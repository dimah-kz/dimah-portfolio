"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Link } from "@/i18n/navigation";
import { RotateCcwIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

/**
 * A page that failed while it ran in the browser, in the page's language,
 * between the header and the footer. `retry` renders the page again.
 */
export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const t = useTranslations();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="flex flex-1 flex-col px-4 py-24">
      <title>{t("error.title")}</title>
      <Empty>
        <EmptyHeader>
          <EmptyTitle className="text-xl">{t("error.title")}</EmptyTitle>
          <EmptyDescription className="text-sm">
            {t("error.description")}
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row flex-wrap justify-center gap-2">
          <Button type="button" onClick={() => retry()}>
            <RotateCcwIcon data-icon="inline-start" />
            {t("error.retry")}
          </Button>
          <Link href="/" className={buttonVariants({ variant: "ghost" })}>
            {t("notFound.home")}
          </Link>
        </EmptyContent>
      </Empty>
    </main>
  );
}
