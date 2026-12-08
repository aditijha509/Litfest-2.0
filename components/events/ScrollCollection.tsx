'use client';

import type { ElysiumEventItem } from '@/data/eventsData';
import EventScroll from '@/components/events/EventScroll';

interface ScrollCollectionProps {
  events: ElysiumEventItem[];
  activeEventId: string | null;
  locked: boolean;
  onSelect: (event: ElysiumEventItem, el: HTMLButtonElement) => void;
}

/**
 * Zigzag vertical composition of all five closed parchment scrolls,
 * visible on both portrait mobile and desktop without horizontal overflow.
 */
export default function ScrollCollection({
  events,
  activeEventId,
  locked,
  onSelect,
}: ScrollCollectionProps) {
  return (
    <div className="relative z-10 w-full max-w-[min(96vw,540px)] flex flex-col -space-y-1 sm:space-y-0 sm:gap-2 px-1">
      {events.map((event, index) => (
        <EventScroll
          key={event.id}
          event={event}
          index={index}
          isHiddenSlot={activeEventId === event.id}
          isDimmed={Boolean(activeEventId && activeEventId !== event.id)}
          disabled={locked}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}