/** Optional server-side ComfyUI adapter. The static demo uses the local VAE.
 * Only an operator-selected backend and trusted API-format workflow belong here. */
export async function submitWorkflow(
  base,
  workflow,
  token = process.env.COMFY_TOKEN,
) {
  const url = new URL("prompt", base.endsWith("/") ? base : base + "/");
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: JSON.stringify({ prompt: workflow }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw Error("ComfyUI HTTP " + res.status);
  const data = await res.json();
  if (typeof data.prompt_id !== "string") throw Error("ComfyUI 未返回任务编号");
  return data.prompt_id;
}
export async function getWorkflowHistory(
  base,
  id,
  token = process.env.COMFY_TOKEN,
) {
  const url = new URL(
    "history/" + encodeURIComponent(id),
    base.endsWith("/") ? base : base + "/",
  );
  const res = await fetch(url, {
    headers: token ? { Authorization: "Bearer " + token } : {},
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw Error("ComfyUI HTTP " + res.status);
  return res.json();
}
