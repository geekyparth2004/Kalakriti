import { bindings } from "@/lib/live-catalog";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  if (!/^[0-9a-f-]{36}\.(jpg|png|webp)$/.test(key))
    return new Response(null, { status: 404 });
  const object = await bindings().PHOTOS.get(key);
  if (!object) return new Response(null, { status: 404 });
  return new Response(object.body as unknown as BodyInit, {
    headers: {
      "Content-Type":
        object.httpMetadata?.contentType ?? "application/octet-stream",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      ETag: object.httpEtag,
    },
  });
}
