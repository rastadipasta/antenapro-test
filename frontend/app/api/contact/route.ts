export async function POST() {
  return Response.json(
    { error: "Slanje putem obrasca privremeno je isključeno." },
    { status: 503, headers: { "Cache-Control": "no-store" } }
  );
}
