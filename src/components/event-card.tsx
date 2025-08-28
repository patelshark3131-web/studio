import Image from 'next/image';
import type { EventWithSummary } from '@/lib/types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CountdownTimer } from './countdown-timer';
import { Calendar, MapPin, ExternalLink, Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface EventCardProps {
  event: EventWithSummary;
}

export function EventCard({ event }: EventCardProps) {
  const eventDate = new Date(event.date_time);
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = eventDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <Image
          src={event.poster_url}
          alt={event.title}
          width={600}
          height={400}
          className="w-full h-48 object-cover"
          data-ai-hint={`${event.category.toLowerCase()} event`}
        />
        <Badge
          variant="default"
          className="absolute top-3 right-3 bg-primary/80 backdrop-blur-sm"
        >
          {event.category}
        </Badge>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-xl mb-2 font-headline">{event.title}</CardTitle>
        <div className="space-y-3 text-sm text-muted-foreground">
          <div className="flex items-start gap-2">
            <Info className="h-4 w-4 mt-0.5 shrink-0" />
            <p className="text-sm text-foreground/90">{event.summary}</p>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0" />
            <span>{formattedDate} at {formattedTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{event.venue}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 flex flex-col items-start gap-4">
        <CountdownTimer targetDate={event.date_time} />
        <TooltipProvider>
          <div className="flex justify-between w-full items-center">
             <Tooltip>
              <TooltipTrigger asChild>
                <div className="text-xs text-muted-foreground cursor-pointer">
                  Organized by: <span className="font-semibold text-foreground">{event.organizer.name}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Contact: {event.organizer.contact}</p>
              </TooltipContent>
            </Tooltip>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href={event.registration_link} target="_blank" rel="noopener noreferrer">
                Register <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </TooltipProvider>
      </CardFooter>
    </Card>
  );
}
