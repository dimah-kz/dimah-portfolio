import { placeholderSlug } from "@/lib/static-params";
import { notFound } from "next/navigation";
import { Suspense } from "react";

/**
 * Any path the language has no page for. Sends it to `[locale]/not-found.tsx`,
 * so a 404 keeps the language, the header, and the footer.
 *
 * It sits in `(home)`, so it is static like every page: a path is rendered
 * once, on its first request, before the response starts, and answers with a
 * real `404` status. The path is read inside `<Suspense>`, like a post's slug,
 * so the 404 is rendered on the server.
 */
export default function UnknownPage(props: PageProps<"/[locale]/[...rest]">) {
  return (
    <Suspense>
      <Missing params={props.params} />
    </Suspense>
  );
}

async function Missing({
  params,
}: Pick<PageProps<"/[locale]/[...rest]">, "params">): Promise<never> {
  await params;
  notFound();
}

/** A static route builds at least one path; this one is a 404 too. */
export function generateStaticParams() {
  return [{ rest: [placeholderSlug] }];
}
