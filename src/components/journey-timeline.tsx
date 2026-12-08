import { InlineText } from "@/components/inline-text";
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/reui/timeline";
import type { Milestone } from "@/lib/site-config";
import { cn } from "cn";

/**
 * `about.journey` on ReUI's `Timeline`, oldest first, as an ordered list. Each
 * milestone is a hollow ring; the last, where things stand now, is the brand
 * dot with a soft halo, and the hairline into it turns to the brand. The line
 * keeps ReUI's gap around every ring instead of running through it.
 *
 * A journey is a story, not progress, so no step is marked completed
 * (`defaultValue={0}`). The parts are styled the way ReUI's own examples do
 * it, with `className` on each part.
 */
export function JourneyTimeline({ items }: { items: Milestone[] }) {
  if (items.length === 0) return null;

  return (
    <Timeline defaultValue={0} render={<ol />}>
      {items.map((item, index) => {
        const step = index + 1;
        const current = step === items.length;
        const beforeCurrent = step === items.length - 1;

        return (
          <TimelineItem
            key={item.title}
            step={step}
            render={<li />}
            className="gap-1 group-data-[orientation=vertical]/timeline:not-last:pb-8"
          >
            <TimelineHeader>
              <TimelineSeparator
                className={cn(
                  "group-data-[orientation=vertical]/timeline:w-px",
                  beforeCurrent
                    ? "bg-transparent bg-linear-to-b from-border to-brand/60"
                    : "bg-border",
                )}
              />
              {item.period ? (
                // Free text, such as "University", so not a `<time>`.
                <TimelineDate render={<p />} className="tabular-nums">
                  {item.period}
                </TimelineDate>
              ) : null}
              <TimelineTitle className="text-[0.9375rem]">
                {item.title}
              </TimelineTitle>
              <TimelineIndicator
                className={cn(
                  "size-3 border-[1.5px] group-data-[orientation=vertical]/timeline:top-0.5",
                  current
                    ? "border-brand bg-brand ring-4 ring-brand/20"
                    : "border-muted-foreground/40 bg-background",
                )}
              />
            </TimelineHeader>
            {item.description ? (
              <TimelineContent
                render={<p />}
                className="text-sm/relaxed text-pretty"
              >
                <InlineText text={item.description} />
              </TimelineContent>
            ) : null}
          </TimelineItem>
        );
      })}
    </Timeline>
  );
}
