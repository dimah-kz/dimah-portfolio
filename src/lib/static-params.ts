/**
 * The slug of a route's placeholder param. No file in `content/` is named
 * this, so the route answers it with a 404.
 */
export const placeholderSlug = "_";

/**
 * Params for `generateStaticParams`, never empty. With Cache Components a
 * dynamic route needs at least one param to be built and checked, so a list
 * with nothing in it yet (a language with no posts, a blog with no tags) gets
 * the placeholder instead.
 */
export function nonEmptyParams<T>(params: T[], placeholder: T): T[] {
  return params.length > 0 ? params : [placeholder];
}
