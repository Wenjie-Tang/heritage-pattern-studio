import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { inferPixels, modelInfo } from '../src/ai/model.js';

test('trained decoder is reproducible and emits a finite 24 x 24 learned probability field', () => {
  const first = inferPixels(1206);
  assert.deepEqual(first, inferPixels(1206));
  assert.equal(first.width, 24);
  assert.equal(first.height, 24);
  assert.equal(first.pixels.length, 576);
  assert.ok(first.pixels.every(p => Number.isFinite(p) && p >= 0 && p <= 1));
  assert.ok(Math.max(...first.pixels) - Math.min(...first.pixels) > 0.5);
  for (let y = 0; y < first.height; y++) {
    for (let x = 0; x < first.width; x++) {
      const p = first.pixels[y * 24 + x];
      assert.equal(p, first.pixels[(23-y) * 24 + x]);
      assert.equal(p, first.pixels[y * 24 + 23-x]);
    }
  }
});

test('independent prior samples produce different output designs', () => {
  const masks = new Set();
  for (let seed = 0; seed < 16; seed++) {
    masks.add(Array.from(inferPixels(seed).pixels, p => Number(p >= 0.5)).join(''));
  }
  assert.equal(masks.size, 16);
});

test('bundled weights match the completed training experiment', () => {
  const raw = readFileSync(new URL('../src/ai/weights.js', import.meta.url));
  const report = JSON.parse(readFileSync(new URL('../src/ai/training.json', import.meta.url), 'utf8'));
  assert.equal(createHash('sha256').update(raw).digest('hex'), report.weights_source_sha256);
  assert.equal(report.train_size, modelInfo.trainingSamples);
  assert.ok(report.training_curve.at(-1).mean_code_bce < report.validation_mean_cell_baseline_bce);
});
