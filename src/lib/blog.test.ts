import { describe, expect, it } from "vitest";
import { getPosts } from "./blog";

function page(slug: string, date?: string) {
  return { slugs: [slug], data: { title: slug, date } };
}

describe("getPosts", () => {
  it("puts undated posts first, then the newest", () => {
    const posts = getPosts([
      page("old", "2024-01-01"),
      page("draft"),
      page("new", "2025-06-01"),
      page("middle", "2024-09-15"),
      page("other-draft"),
    ]);

    expect(posts.map((post) => post.slug)).toEqual([
      "draft",
      "other-draft",
      "new",
      "middle",
      "old",
    ]);
  });

  it("gives the fallback author to a post that lists none", () => {
    const [post] = getPosts([page("a")], {}, { name: "Dimah" });
    expect(post.authors).toEqual([{ name: "Dimah" }]);
  });
});
