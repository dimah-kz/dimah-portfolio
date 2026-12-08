import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import { formats } from "./formats";
import { loadMessages } from "./messages";
import { routing } from "./routing";

/**
 * next-intl's config for a render. The language is the `[locale]` segment,
 * read with `next/root-params`, so every page stays static without passing
 * the language down. A first segment that is not a language (such as
 * `/missing.png`, which also matches `[locale]`) is a 404.
 *
 * Route handlers have no root params: they pass the language themselves, as
 * `getTranslations({ locale })`, which arrives here as `locale`.
 */
export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const segment = await rootParams.locale();
    if (!hasLocale(routing.locales, segment)) notFound();
    locale = segment;
  }

  return {
    locale,
    messages: await loadMessages(locale),
    formats,
    // Dates are calendar days, rendered the same on the server and in the browser.
    timeZone: "UTC",
  };
});
