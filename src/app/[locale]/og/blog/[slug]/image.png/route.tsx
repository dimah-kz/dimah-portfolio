import { defaultLocale, isLocale, locales } from "@/i18n/locales";
import { findPost } from "@/lib/blog";
import { OgCard, OgProjectArt } from "@/lib/og/card";
import { ogImageResponse, renderOgImage } from "@/lib/og/render";
import { projectsForTags } from "@/lib/projects";
import { postsIn } from "@/lib/source";
import { nonEmptyParams, placeholderSlug } from "@/lib/static-params";
import { getFormatter, getTranslations } from "next-intl/server";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";

/** The card of a post, rendered once per post and language. */
async function postImage(locale: string, slug: string) {
  "use cache";
  cacheLife("max");

  const found = isLocale(locale) ? findPost(postsIn(locale), slug) : undefined;
  if (!isLocale(locale) || !found) return;

  const t = await getTranslations({ locale });
  const format = await getFormatter({ locale });
  const { post } = found;
  // A post about one project shows its logo; a post about several shows none.
  const [project, ...others] = projectsForTags(
    locale,
    post.tags.map((tag) => tag.name),
  );

  return renderOgImage(
    <OgCard
      locale={locale}
      eyebrow={t("nav.blog")}
      title={post.title}
      description={post.description}
      meta={[
        ...(post.date ? [format.dateTime(post.date, "date")] : []),
        ...(post.readingTime
          ? [t("blog.readingTime", { minutes: post.readingTime })]
          : []),
      ]}
      art={
        project && others.length === 0 ? (
          <OgProjectArt project={project} />
        ) : undefined
      }
    />,
  );
}

export async function GET(
  _req: Request,
  { params }: RouteContext<"/[locale]/og/blog/[slug]/image.png">,
) {
  const { locale, slug } = await params;
  const image = await postImage(locale, slug);
  if (!image) notFound();

  return ogImageResponse(image);
}

export function generateStaticParams() {
  return nonEmptyParams(
    locales.flatMap((locale) =>
      postsIn(locale).map((post) => ({ locale, slug: post.slug })),
    ),
    { locale: defaultLocale, slug: placeholderSlug },
  );
}
