'use server';

/**
 * @fileOverview An event recommendation AI agent.
 *
 * - recommendEvents - A function that handles the event recommendation process.
 * - RecommendEventsInput - The input type for the recommendEvents function.
 * - RecommendEventsOutput - The return type for the recommendEvents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendEventsInputSchema = z.object({
  userId: z.string().describe('The ID of the user for whom to recommend events.'),
  interests: z.array(z.string()).describe('The interests of the user.'),
  pastEvents: z.array(z.string()).describe('The IDs of the events the user has attended in the past.'),
});
export type RecommendEventsInput = z.infer<typeof RecommendEventsInputSchema>;

const RecommendEventsOutputSchema = z.object({
  recommendedEvents: z.array(z.string()).describe('The IDs of the events recommended for the user.'),
});
export type RecommendEventsOutput = z.infer<typeof RecommendEventsOutputSchema>;

export async function recommendEvents(input: RecommendEventsInput): Promise<RecommendEventsOutput> {
  return recommendEventsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendEventsPrompt',
  input: {schema: RecommendEventsInputSchema},
  output: {schema: RecommendEventsOutputSchema},
  prompt: `You are an AI event recommendation engine. You will be provided with a user ID, their interests, and the events they have attended in the past.

  You must return a list of event IDs that you recommend for the user based on their interests and past attendance. Only return event ids that the user hasn't attended before.

  User ID: {{{userId}}}
  Interests: {{#each interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Past Events: {{#each pastEvents}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  `, 
});

const recommendEventsFlow = ai.defineFlow(
  {
    name: 'recommendEventsFlow',
    inputSchema: RecommendEventsInputSchema,
    outputSchema: RecommendEventsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
