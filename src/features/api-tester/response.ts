export async function formatResponse(response: Response): Promise<string> {
  const text = await response.text();
  if (!response.headers.get("content-type")?.includes("application/json")) return text;
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}
