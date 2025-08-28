"use client";

import { useState, useMemo } from 'react';
import type { EventWithSummary } from '@/lib/types';
import { EventCard } from './event-card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Search, Sparkles } from 'lucide-react';

interface EventListProps {
  events: EventWithSummary[];
  recommendedEventIds: Set<string>;
}

const categories = ['All', 'Technical', 'Cultural', 'Sports', 'Workshop'];

export function EventList({ events, recommendedEventIds }: EventListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesCategory =
        selectedCategory === 'All' || event.category === selectedCategory;
      const matchesSearch =
        searchTerm === '' ||
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [events, searchTerm, selectedCategory]);

  const recommendedEvents = filteredEvents.filter(e => recommendedEventIds.has(e.event_id) && e.date_time > new Date().toISOString());
  const otherEvents = filteredEvents.filter(e => !recommendedEventIds.has(e.event_id) && e.date_time > new Date().toISOString());

  return (
    <div className="space-y-8">
      <div className="p-6 rounded-lg bg-card border shadow-sm">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search events..."
              className="w-full pl-10"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className="transition-all"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {recommendedEvents.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold tracking-tight">Recommended for You</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recommendedEvents.map(event => (
              <EventCard key={event.event_id} event={event} />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          {searchTerm || selectedCategory !== 'All' ? 'Filtered Events' : 'All Upcoming Events'}
        </h2>
        {otherEvents.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherEvents.map(event => (
              <EventCard key={event.event_id} event={event} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center bg-card rounded-lg border">
            <p className="text-lg font-medium text-muted-foreground">No events found.</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters.</p>
          </div>
        )}
      </section>
    </div>
  );
}
