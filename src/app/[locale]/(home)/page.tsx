import { Hero } from "@/components/home/hero";
import {
  AboutSection,
  ContactSection,
  JourneySection,
  WorkSection,
  WritingSection,
} from "@/components/home/sections";
import { JsonLd } from "@/components/json-ld";
import { pageMeta, profilePageJsonLd } from "@/lib/seo";
import { postsIn } from "@/lib/source";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";

/** Posts on the home page. The rest are on `/blog`. */
const latestPostCount = 3;

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta(await getLocale(), "/");
}

export default async function HomePage() {
  const locale = await getLocale();

  return (
    <main id="main" className="flex flex-1 flex-col">
      <JsonLd data={profilePageJsonLd(locale)} />
      <Hero />
      <AboutSection />
      <JourneySection />
      <WorkSection />
      <WritingSection posts={postsIn(locale).slice(0, latestPostCount)} />
      <ContactSection />
    </main>
  );
}
