/**
 * Contact details.
 *
 * The address is assembled at runtime inside client components so it never
 * appears in server-rendered HTML. Cloudflare's Email Address Obfuscation
 * rewrites plain addresses in HTML into `/cdn-cgi/l/email-protection` links;
 * that endpoint returns 404 on Cloudflare Pages, and Search Console reports
 * those links as broken pages. Keeping the address out of the HTML avoids the
 * rewrite (the JSON-LD script is not rewritten by Cloudflare either).
 */
const CONTACT_USER = "connect";
const CONTACT_DOMAIN = "milinds.dev";

export const CONTACT_EMAIL = `${CONTACT_USER}@${CONTACT_DOMAIN}`;

/** `mailto:` URL with optional subject and body. */
export function contactMailto({
  subject,
  body,
}: {
  subject?: string;
  body?: string;
} = {}): string {
  const base = `mailto:${CONTACT_EMAIL}`;
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return params.length > 0 ? `${base}?${params.join("&")}` : base;
}
