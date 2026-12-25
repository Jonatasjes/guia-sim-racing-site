import type { NextRequest } from "next/server";

import { parseFilters, parsePage } from "@/lib/products/filters";
import { getProductListing } from "@/lib/products/queries";

/** Uma página da listagem em JSON, para a rolagem infinita. Aceita os mesmos parâmetros de /produtos. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = Object.fromEntries([...new Set(searchParams.keys())].map((key) => [key, searchParams.getAll(key)]));
  const listing = await getProductListing(parseFilters(query), parsePage(query));

  if (listing.status !== "ok") return Response.json(null, { status: listing.status === "error" ? 502 : 404 });

  return Response.json(listing.results, { headers: { "X-Robots-Tag": "noindex" } });
}
