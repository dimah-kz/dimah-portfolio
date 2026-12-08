import {
  BlogBackLink,
  BlogBody,
  BlogByline,
  BlogDescription,
  BlogHeader,
  BlogPage,
  BlogPostNav,
  BlogTags,
  BlogTitle,
} from "@/components/blog";
import { JsonLd } from "@/components/json-ld";
import { getMDXComponents } from "@/components/mdx";
import { isLocale } from "@/i18n/locales";
import { findPost } from "@/lib/blog";
import { articleJsonLd, ogImage, pageMeta } from "@/lib/seo";
import { blogSource, postLocales, postsIn } from "@/lib/source";
import { nonEmptyParams, placeholderSlug } from "@/lib/static-params";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

/**
 * The post is read from the URL at the top of the page, so its whole text is
 * in the HTML, readable without JavaScript. That leaves no App Shell to share
 * between posts, so links to a post prefetch it whole (`prefetch`) instead.
 */
export const instant = false;

export default async function BlogPostPage(
  props: PageProps<"/[locale]/blog/[slug]">,
) {
  const { slug } = await props.params;
  const locale = await getLocale();

  const page = blogSource.getPage([slug], locale);
  const found = findPost(postsIn(locale), slug);
  if (!page || !found) notFound();

  const { post, newer, older } = found;
  const MDX = page.data.body;

  return (
    <main id="main" className="relative isolate flex flex-1 flex-col">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-14 -z-10 h-[28rem] bg-wash"
      />
      <JsonLd data={articleJsonLd(locale, post, ogImage.post(slug, locale))} />
      <BlogPage toc={page.data.toc}>
        <BlogHeader>
          <BlogBackLink />
          <BlogTags tags={post.tags} />
          <div className="flex flex-col gap-3">
            <BlogTitle>{post.title}</BlogTitle>
            <BlogDescription>{post.description}</BlogDescription>
          </div>
          <BlogByline post={post} />
        </BlogHeader>
        <BlogBody>
          <MDX components={getMDXComponents()} />
        </BlogBody>
        <BlogPostNav newer={newer} older={older} />
      </BlogPage>
    </main>
  );
}

/**
 * Each language builds only the posts written in it. Any other slug is a 404,
 * rendered on first request.
 */
export function generateStaticParams({
  params,
}: {
  params: Awaited<LayoutProps<"/[locale]">["params"]>;
}) {
  const posts = isLocale(params.locale) ? postsIn(params.locale) : [];
  return nonEmptyParams(
    posts.map((post) => ({ slug: post.slug })),
    { slug: placeholderSlug },
  );
}

export async function generateMetadata(
  props: PageProps<"/[locale]/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const locale = await getLocale();
  const found = findPost(postsIn(locale), slug);
  if (!found) notFound();

  const { post } = found;
  const translations = postLocales(slug);

  return pageMeta(
    locale,
    post.path,
    {
      title: post.title,
      description: post.description,
      openGraph: {
        type: "article",
        authors: post.authors.map((author) => author.name),
        tags: post.tags.map((tag) => tag.name),
        ...(post.date ? { publishedTime: post.date.toISOString() } : {}),
      },
    },
    { image: ogImage.post(slug, locale), translations },
  );
}
