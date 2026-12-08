import { fontVariables } from "@/app/fonts";
import { JsonLd } from "@/components/json-ld";
import { MotionProvider } from "@/components/motion-provider";
import { DirectionProvider } from "@/components/ui/direction";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { fumadocsI18n } from "@/i18n/fumadocs";
import { localeConfig } from "@/i18n/locales";
import { routing } from "@/i18n/routing";
import { findProfile } from "@/lib/links";
import {
  defaultTitle,
  isPreviewDeploy,
  pageMeta,
  siteJsonLd,
  siteKeywords,
} from "@/lib/seo";
import { authorName, site, siteCopy } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import "../global.css";

const indexable = !isPreviewDeploy();
const xHandle = findProfile("x")?.handle;

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

/**
 * Every language is built ahead of time. Any other first segment is a 404,
 * from `src/i18n/request.ts`.
 */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    ...pageMeta(locale, "/"),
    metadataBase: new URL(site.url),
    title: {
      default: defaultTitle(locale),
      template: `%s · ${site.name}`,
    },
    description: siteCopy(locale).description,
    applicationName: site.name,
    authors: [{ name: authorName(locale), url: site.url }],
    creator: authorName(locale),
    publisher: site.name,
    category: "technology",
    keywords: siteKeywords(locale),
    twitter: {
      card: "summary_large_image",
      ...(xHandle ? { site: `@${xHandle}`, creator: `@${xHandle}` } : {}),
    },
    robots: indexable
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : { index: false, follow: false },
  };
}

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  // The `[locale]` segment, through `next/root-params` (see `request.ts`).
  const locale = await getLocale();
  const { dir } = localeConfig[locale];

  return (
    <html
      lang={locale}
      dir={dir}
      className={fontVariables}
      suppressHydrationWarning
    >
      <body className="flex min-h-svh flex-col antialiased">
        <JsonLd data={siteJsonLd(locale)} />
        <NextIntlClientProvider>
          <DirectionProvider direction={dir}>
            <TooltipProvider>
              <RootProvider
                dir={dir}
                i18n={fumadocsI18n(locale)}
                search={{ enabled: false }}
              >
                <MotionProvider>
                  {children}
                  <Toaster />
                </MotionProvider>
              </RootProvider>
            </TooltipProvider>
          </DirectionProvider>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
