// Decoder inference for the synthetic-grid variational autoencoder.
import { weights } from './weights.js';

export const modelName = '织格 VAE · 24';
export const modelInfo = Object.freeze({
  id: 'wensheng-grid-vae-v1',
  name: modelName,
  method: 'β-VAE',
  latentDimensions: 8,
  trainingSamples: 6144,
  trainingData: '项目自制的二值几何格网',
  width: 24,
  height: 24,
});

/** @param {{data:string, scale:number}} tensor */
function unpack(tensor) {
  const bytes = Uint8Array.from(atob(tensor.data), char => char.charCodeAt(0));
  const view = new DataView(bytes.buffer);
  return Float32Array.from({ length: bytes.length / 2 }, (_, i) => view.getInt16(2*i, true) * tensor.scale);
}

const decoder = {
  hidden: unpack(weights.d),
  bias: unpack(weights.db),
  output: unpack(weights.o),
  outBias: unpack(weights.ob),
};

/** Reproducible source for the Gaussian prior. @param {number|string} seed */
function randomFrom(seed) {
  let state = 2166136261;
  for (const c of String(seed)) state = Math.imul(state ^ c.charCodeAt(0), 16777619);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let n = Math.imul(state ^ (state >>> 15), 1 | state);
    n ^= n + Math.imul(n ^ (n >>> 7), 61 | n);
    return (((n ^ (n >>> 14)) >>> 0) + 0.5) / 4294967296;
  };
}

/**
 * Sample a standard Gaussian prior, pass it through the learned decoder and
 * mirror its 12 x 12 probability field about the central warp and weft axes.
 * Pixels are in row-major order and describe foreground yarn probability.
 * @param {number|string} seed
 * @returns {{width:number, height:number, pixels:Float32Array}}
 */
export function inferPixels(seed) {
  const random = randomFrom(seed);
  const z = new Float32Array(modelInfo.latentDimensions);
  for (let i = 0; i < z.length; i += 2) {
    const radius = Math.sqrt(-2 * Math.log(random()));
    const angle = 2 * Math.PI * random();
    z[i] = radius * Math.cos(angle);
    z[i+1] = radius * Math.sin(angle);
  }

  const hidden = decoder.bias.slice();
  for (let j = 0; j < hidden.length; j++) {
    let sum = hidden[j];
    for (let i = 0; i < z.length; i++) sum += z[i] * decoder.hidden[i * hidden.length + j];
    hidden[j] = Math.tanh(sum);
  }

  const quadrant = new Float32Array(12 * 12);
  for (let k = 0; k < quadrant.length; k++) {
    let logit = decoder.outBias[k];
    for (let j = 0; j < hidden.length; j++) logit += hidden[j] * decoder.output[j * quadrant.length + k];
    quadrant[k] = 1 / (1 + Math.exp(-logit));
  }

  const size = modelInfo.width;
  const pixels = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const row = y < 12 ? 11-y : y-12;
    for (let x = 0; x < size; x++) {
      const column = x < 12 ? 11-x : x-12;
      pixels[y * size + x] = quadrant[row * 12 + column];
    }
  }
  return { width: size, height: size, pixels };
}
