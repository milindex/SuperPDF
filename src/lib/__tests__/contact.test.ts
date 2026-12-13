import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL, contactMailto } from "../contact";

describe("contactMailto", () => {
  it("returns a plain mailto URL when there are no parameters", () => {
    expect(contactMailto()).toBe(`mailto:${CONTACT_EMAIL}`);
  });

  it("percent-encodes the subject and body", () => {
    const url = contactMailto({
      subject: "Hello there",
      body: "Line 1\nLine 2",
    });

    expect(url).toBe(
      `mailto:${CONTACT_EMAIL}?subject=Hello%20there&body=Line%201%0ALine%202`,
    );
  });
});
