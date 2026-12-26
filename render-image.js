export async function onRequestPost(context) {
  const { prompt } = await context.request.json();
  const result = await context.env.AI.run("@cf/black-forest-labs/flux-1-schnell", {
    prompt: prompt,
    num_steps: 4
  });
  return new Response(JSON.stringify(result), {
    headers: { "Content-Type": "application/json" }
  });
}
