"use client";

import { useState, useEffect } from 'react';

interface ClientOnlyDateProps {
  isoDate: string;
}

export function ClientOnlyDate({ isoDate }: ClientOnlyDateProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // Render a placeholder on the server and during initial client render
    return <span>Loading date...</span>;
  }

  const eventDate = new Date(isoDate);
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

  return <span>{formattedDate} at {formattedTime}</span>;
}