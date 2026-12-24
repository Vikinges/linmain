/**
 * The update address of LinArt Cut up to version 2.4 (it was called LinArt Voice then). Those programs ask here;
 * the answer is the feed of /cut, which carries the plain fields they understand next to the signed ones.
 */
export const dynamic = "force-dynamic"

const redirect = () => new Response(null, { status: 302, headers: { Location: "/cut/update.json", "Cache-Control": "no-store" } })

export const GET = redirect
export const HEAD = redirect
