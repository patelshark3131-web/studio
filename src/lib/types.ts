export interface Event {
  event_id: string;
  title: string;
  description: string;
  category: 'Technical' | 'Cultural' | 'Sports' | 'Workshop';
  venue: string;
  date_time: string; // ISO 8601 format
  poster_url: string;
  registration_link: string;
  organizer: {
    name: string;
    contact: string;
  };
}

export interface EventWithSummary extends Event {
  summary: string;
}

export interface User {
  user_id: string;
  name: string;
  email: string;
  interests: string[];
  registered_events: string[];
}
