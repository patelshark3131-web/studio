import type { Event, User } from './types';

function getFutureDate(days: number, hours: number, minutes: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

export const user: User = {
  user_id: 'user_001',
  name: 'Alex Doe',
  email: 'alex.doe@college.edu',
  interests: ['coding', 'robotics', 'sports'],
  registered_events: ['event_001', 'event_004'],
};

export const events: Event[] = [
  {
    event_id: 'event_001',
    title: 'Hackathon 2025',
    description: 'A 24-hour coding challenge where students from all over the campus come together to build innovative projects. Participants will form teams, brainstorm ideas, and code their way to victory. Mentors from the industry will be available to guide the teams. Prizes for the top three teams include cash awards, internships, and goodies. Food and beverages will be provided throughout the event.',
    category: 'Technical',
    venue: 'Auditorium-1',
    date_time: getFutureDate(10, 10, 0),
    poster_url: 'https://picsum.photos/600/400',
    registration_link: 'https://forms.google/1',
    organizer: {
      name: 'Tech Club',
      contact: '9876543210',
    },
  },
  {
    event_id: 'event_002',
    title: 'Annual Sports Meet',
    description: 'The most awaited sporting event of the year is here! Compete in a variety of track and field events, including 100m sprint, long jump, and shot put. Team events like Football, Basketball, and Volleyball will also be held. Show your sportsmanship and win medals for your department. All students are encouraged to participate and cheer for their friends.',
    category: 'Sports',
    venue: 'College Stadium',
    date_time: getFutureDate(25, 9, 0),
    poster_url: 'https://picsum.photos/600/400',
    registration_link: 'https://forms.google/2',
    organizer: {
      name: 'Sports Committee',
      contact: '9876543211',
    },
  },
  {
    event_id: 'event_003',
    title: 'Cultural Night: Rhapsody',
    description: 'Experience a magical evening filled with music, dance, and drama. Rhapsody, our annual cultural fest, showcases the incredible talent of our students. From classical dance performances to rock band battles, there is something for everyone. Come and witness the vibrant culture of our college. Entry is free for all students.',
    category: 'Cultural',
    venue: 'Open Air Theatre',
    date_time: getFutureDate(15, 18, 30),
    poster_url: 'https://picsum.photos/600/400',
    registration_link: 'https://forms.google/3',
    organizer: {
      name: 'Cultural Club',
      contact: '9876543212',
    },
  },
  {
    event_id: 'event_004',
    title: 'Robotics Workshop',
    description: 'A hands-on workshop on building and programming robots using Arduino. This workshop is designed for beginners with no prior experience in robotics. You will learn the basics of electronics, microcontrollers, and programming. By the end of the workshop, you will have built your own line-following robot. Kits will be provided to all participants.',
    category: 'Workshop',
    venue: 'Room 303, CS Block',
    date_time: getFutureDate(5, 14, 0),
    poster_url: 'https://picsum.photos/600/400',
    registration_link: 'https://forms.google/4',
    organizer: {
      name: 'Robotics Club',
      contact: '9876543213',
    },
  },
    {
    event_id: 'event_005',
    title: 'AI & Machine Learning Seminar',
    description: 'Join us for a deep dive into the world of Artificial Intelligence and Machine Learning. Esteemed guest speakers from leading tech companies will share their insights on the latest trends and future of AI. This seminar is a must-attend for anyone interested in a career in AI/ML. There will be a Q&A session after the talks.',
    category: 'Technical',
    venue: 'Main Auditorium',
    date_time: getFutureDate(30, 11, 0),
    poster_url: 'https://picsum.photos/600/400',
    registration_link: 'https://forms.google/5',
    organizer: {
      name: 'Computer Science Dept.',
      contact: '9876543214',
    },
  },
  {
    event_id: 'event_006',
    title: 'Photography Club Exhibition',
    description: 'Explore the world through the lenses of our talented student photographers. The exhibition will feature a collection of stunning photographs capturing moments of life on campus and beyond. A panel of professional photographers will judge the entries, and the best photographs will be awarded prizes. Come and get inspired!',
    category: 'Cultural',
    venue: 'Art Gallery',
    date_time: getFutureDate(2, 10, 0),
    poster_url: 'https://picsum.photos/600/400',
    registration_link: 'https://forms.google/6',
    organizer: {
      name: 'Photography Club',
      contact: '9876543215',
    },
  },
];
