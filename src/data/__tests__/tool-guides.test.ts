import { describe, expect, it } from "vitest";
import { toolsRegistry } from "@/registry/tools";
import { toolGuides } from "../tool-guides";

describe("toolGuides", () => {
  it("only targets tools that exist in the registry", () => {
    const ids = new Set(toolsRegistry.map((tool) => tool.id));

    for (const id of Object.keys(toolGuides)) {
      expect(ids.has(id), `unknown tool id: ${id}`).toBe(true);
    }
  });

  it("only links to related tools that exist in the registry", () => {
    const slugs = new Set(toolsRegistry.map((tool) => tool.slug));

    for (const [id, guide] of Object.entries(toolGuides)) {
      for (const related of guide.related) {
        expect(
          slugs.has(related.slug),
          `${id} links to unknown slug: ${related.slug}`,
        ).toBe(true);
      }
    }
  });

  it("gives every guide a heading, steps and questions", () => {
    for (const [id, guide] of Object.entries(toolGuides)) {
      expect(guide.heading, id).not.toBe("");
      expect(guide.steps.length, id).toBeGreaterThan(0);
      expect(guide.faq.length, id).toBeGreaterThan(0);
    }
  });
});
