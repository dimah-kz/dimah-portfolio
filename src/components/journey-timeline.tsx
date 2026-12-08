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

/**
 * `about.journey` on ReUI's `Timeline`, oldest first, as an ordered list.
 * Every milestone has happened, so each one is completed; the last, where
 * things stand now, carries the brand mark.
 */
export function JourneyTimeline({ items }: { items: Milestone[] }) {
  if (items.length === 0) return null;

  return (
    <Timeline defaultValue={items.length} render={<ol />}>
      {items.map((item, index) => {
        const step = index + 1;

        return (
          <TimelineItem key={item.title} step={step} render={<li />}>
            <TimelineHeader>
              <TimelineSeparator />
              {item.period ? (
                // Free text, such as "University", so not a `<time>`.
                <TimelineDate render={<p />}>{item.period}</TimelineDate>
              ) : null}
              <TimelineTitle>{item.title}</TimelineTitle>
              <TimelineIndicator className="flex items-center justify-center">
                {step === items.length ? (
                  <span className="size-1.5 rounded-full bg-brand" />
                ) : null}
              </TimelineIndicator>
            </TimelineHeader>
            {item.description ? (
              <TimelineContent render={<p />} className="text-pretty">
                <InlineText text={item.description} />
              </TimelineContent>
            ) : null}
          </TimelineItem>
        );
      })}
    </Timeline>
  );
}
