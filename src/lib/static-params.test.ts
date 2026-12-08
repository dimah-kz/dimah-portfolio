import { describe, expect, it } from "vitest";
import { nonEmptyParams, placeholderSlug } from "./static-params";

describe("nonEmptyParams", () => {
  it("keeps a list that has params", () => {
    const params = [{ slug: "a" }, { slug: "b" }];
    expect(nonEmptyParams(params, { slug: placeholderSlug })).toBe(params);
  });

  it("gives the placeholder for an empty list", () => {
    expect(nonEmptyParams([], { slug: placeholderSlug })).toEqual([
      { slug: placeholderSlug },
    ]);
  });
});
