import { isHttpUrl } from "@/lib/url";
import type { ApiListing, ApiProductPrices, Offer, OfferStatus, ProductOffers } from "@/types/product-detail";

import { toInstallments } from "./card";

const STATUS: Partial<Record<NonNullable<ApiListing["status"]>, OfferStatus>> = {
  Current: "current",
  Outdated: "outdated",
  OutOfStock: "out-of-stock",
};
const STATUS_ORDER: OfferStatus[] = ["current", "outdated", "out-of-stock"];

function toOffer(listing: ApiListing): Offer[] {
  const { latestPrice: price, sellerName, status } = listing;
  const url = [listing.affiliateUrl, listing.url].find(isHttpUrl);
  const offerStatus = status && STATUS[status];
  if (!price?.cashPrice || !url || !offerStatus) return [];

  return [
    {
      id: listing.id ?? "",
      url,
      sellerName: sellerName ?? "",
      soldBy: price.soldBy && price.soldBy !== sellerName ? price.soldBy : null,
      isInternational: price.isInternational ?? false,
      note: price.note ?? null,
      cash: price.cashPrice,
      installments: toInstallments(price),
      shipping: price.shippingPrice ?? null,
      seenAt: price.collectedAt ?? "",
      status: offerStatus,
    },
  ];
}

/** Anúncios do produto: o melhor preço, os outros atuais, os antigos e, por último, os sem estoque. */
export function toProductOffers(data: ApiProductPrices): ProductOffers {
  const listings = data.listings ?? [];
  const bestId = data.bestPrice?.listingId;
  const offers = listings
    .flatMap(toOffer)
    .sort(
      (a, b) =>
        Number(b.id === bestId) - Number(a.id === bestId) ||
        STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) ||
        a.cash - b.cash,
    );
  const currentSellers = new Set(listings.filter((listing) => listing.status === "Current").map((listing) => listing.sellerId));

  return {
    offers,
    best: offers.find((offer) => offer.id === bestId) ?? null,
    average: currentSellers.size > 1 ? (data.averagePrice ?? null) : null,
    hasAffiliateLink: listings.some((listing) => isHttpUrl(listing.affiliateUrl)),
  };
}
