import { SiteLayout } from "@/components/layout/site-layout";

/**
 * Every page of the site is static: built from `src/lib/site.ts`, `content/`,
 * and the messages, with nothing read per request. The build fails if a page
 * stops being static, such as by reading `headers()` or uncached data.
 */
export const ensureStatic = "navigation";

export default function Layout({ children }: LayoutProps<"/[locale]">) {
  return <SiteLayout>{children}</SiteLayout>;
}
