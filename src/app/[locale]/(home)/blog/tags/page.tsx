import { BlogBackLink, BlogTagCloud } from "@/components/blog";
import { PageHeader } from "@/components/layout/section";
import { locales } from "@/i18n/locales";
import { getTags } from "@/lib/blog";
import { ogImage, pageMeta } from "@/lib/seo";
import { postsIn } from "@/lib/source";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("blog");

  return pageMeta(
    locale,
    "/blog/tags",
    { title: t("allTags"), description: t("tagsDescription") },
    {
      image: ogImage.page("tags", locale),
      translations: locales.filter((item) => getTags(postsIn(item)).length > 0),
    },
  );
}

export default async function BlogTagsPage() {
  const locale = await getLocale();
  const t = await getTranslations("blog");

  return (
    <main id="main" className="flex flex-1 flex-col">
      <PageHeader
        eyebrow={<BlogBackLink />}
        title={t("allTags")}
        description={t("tagsDescription")}
      >
        <div className="pt-2">
          <BlogTagCloud tags={getTags(postsIn(locale))} />
        </div>
      </PageHeader>
    </main>
  );
}
