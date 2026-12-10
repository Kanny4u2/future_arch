import { revalidatePath, revalidateTag } from "next/cache";
import { WP_TAG } from "@/lib/wp";

/**
 * WordPress calls this after every save (cms/futurearch-content.php), with the shared secret in a header.
 * The next visit then reads fresh content instead of an older cached copy.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag(WP_TAG, { expire: 0 });
  revalidatePath("/", "layout"); // every page re-renders with the fresh content
  return Response.json({ ok: true });
}
