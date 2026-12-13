"use client";

import { useEffect, useState } from "react";
import { CONTACT_EMAIL, contactMailto } from "@/lib/contact";

/**
 * Renders the contact address only after mount.
 *
 * Server HTML and the first client render link to the contact page and show
 * "Contact us" instead. Hydration then swaps in the real `mailto:` link. This
 * keeps the address out of the HTML so Cloudflare's Email Address Obfuscation
 * does not turn it into a `/cdn-cgi/l/email-protection` link (which 404s on
 * Cloudflare Pages). The address still works for real visitors and is readable
 * once JavaScript runs.
 */
export function EmailLink({
  className,
  label = "Contact us",
  subject,
}: {
  className?: string;
  /** Text shown before hydration. Defaults to "Contact us". */
  label?: string;
  subject?: string;
}) {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    setEmail(CONTACT_EMAIL);
  }, []);

  return (
    <a
      className={className}
      href={email ? contactMailto({ subject }) : "/contact"}
    >
      {email ?? label}
    </a>
  );
}

export default EmailLink;
