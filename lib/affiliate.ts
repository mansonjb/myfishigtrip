export function getAmazonTag(): string {
  return process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG || "";
}

export function getStay22PartnerId(): string {
  return process.env.NEXT_PUBLIC_STAY22_PARTNER_ID || "";
}

export function getStay22ScriptUrl(): string {
  return process.env.NEXT_PUBLIC_STAY22_SCRIPT_URL || "";
}

/**
 * Append the Amazon Associates tag to an Amazon URL.
 * If no tag is configured, returns the original URL.
 */
export function withAmazonTag(url: string | undefined): string | undefined {
  if (!url) return url;
  const tag = getAmazonTag();
  if (!tag) return url;
  try {
    const u = new URL(url);
    u.searchParams.set("tag", tag);
    return u.toString();
  } catch {
    return url;
  }
}

export function stay22EmbedUrl(opts: {
  lat: number;
  lng: number;
  label?: string;
}): string {
  const partnerId = getStay22PartnerId() || "demo";
  const params = new URLSearchParams({
    aid: partnerId,
    lat: String(opts.lat),
    lng: String(opts.lng),
  });
  if (opts.label) params.set("label", opts.label);
  return `https://www.stay22.com/embed/gm?${params.toString()}`;
}
