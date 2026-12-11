// Preview diagnostics are inspected in browser DevTools. Discard report bodies.
export async function POST() {
  return new Response(null, { status: process.env.VERCEL_ENV === "preview" ? 204 : 404 });
}
