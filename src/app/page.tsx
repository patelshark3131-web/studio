import { recommendEvents } from '@/ai/flows/event-recommendation';
import { summarizeEvent } from '@/ai/flows/event-summarizer';
import { events, user } from '@/lib/data';
import type { EventWithSummary } from '@/lib/types';
import { EventList } from '@/components/event-list';
import { CalendarCheck2 } from 'lucide-react';

export default async function Home() {
  // 1. Get recommendations
  const recommendationResult = await recommendEvents({
    userId: user.user_id,
    interests: user.interests,
    pastEvents: user.registered_events,
  }).catch((e) => {
    console.error("Error fetching recommendations:", e);
    return { recommendedEvents: [] };
  });
  const recommendedEventIds = new Set(recommendationResult.recommendedEvents);

  // 2. Get summaries for all events
  const summaryPromises = events.map(event =>
    summarizeEvent({ eventDescription: event.description }).catch(e => {
      console.error(`Error summarizing event ${event.event_id}:`, e);
      // Fallback to a truncated description
      return { summary: event.description.substring(0, 150) + '...' };
    })
  );
  const summaries = await Promise.all(summaryPromises);

  // 3. Combine events with their summaries
  const eventsWithSummaries: EventWithSummary[] = events.map((event, index) => ({
    ...event,
    summary: summaries[index].summary,
  }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 w-full border-b bg-card shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <CalendarCheck2 className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-bold text-primary">CampusPulse</h1>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6">
        <EventList events={eventsWithSummaries} recommendedEventIds={recommendedEventIds} />
      </main>
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground md:px-6">
          <p>&copy; {new Date().getFullYear()} CampusPulse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
