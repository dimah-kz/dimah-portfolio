import { defaultLocale, isLocale, locales } from "@/i18n/locales";
import { getTagPosts, getTags } from "@/lib/blog";
import { OgCard, OgProjectArt } from "@/lib/og/card";
import { ogImageResponse, renderOgImage } from "@/lib/og/render";
import { projectByTag } from "@/lib/projects";
import { postsIn } from "@/lib/source";
import { nonEmptyParams, placeholderSlug } from "@/lib/static-params";
import { getTranslations } from "next-intl/server";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";

/** The card of a tag, rendered once per tag and language. */
async function tagImage(locale: string, tag: string) {
  "use cache";
  cacheLife("max");

  const result = isLocale(locale)
    ? getTagPosts(postsIn(locale), tag)
    : undefined;
  if (!isLocale(locale) || !result) return;

  const t = await getTranslations({ locale, namespace: "blog" });
  const project = projectByTag(locale, result.tag.name);

  return renderOgImage(
    <OgCard
      locale={locale}
      eyebrow={t("tags")}
      title={result.tag.name}
      description={
        project?.description ?? t("taggedDescription", { tag: result.tag.name })
      }
      meta={[t("posts", { count: result.posts.length })]}
      art={project ? <OgProjectArt project={project} /> : undefined}
    />,
  );
}

export async function GET(
  _req: Request,
  { params }: RouteContext<"/[locale]/og/tags/[tag]/image.png">,
) {
  const { locale, tag } = await params;
  const image = await tagImage(locale, tag);
  if (!image) notFound();

  return ogImageResponse(image);
}

export function generateStaticParams() {
  return nonEmptyParams(
    locales.flatMap((locale) =>
      getTags(postsIn(locale)).map((tag) => ({ locale, tag: tag.slug })),
    ),
    { locale: defaultLocale, tag: placeholderSlug },
  );
}
