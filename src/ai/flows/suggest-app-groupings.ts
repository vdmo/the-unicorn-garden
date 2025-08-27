'use server';
/**
 * @fileOverview AI-powered app grouping suggestions.
 *
 * - suggestAppGroupings - A function that suggests alternative app groupings using AI.
 * - SuggestAppGroupingsInput - The input type for the suggestAppGroupings function.
 * - SuggestAppGroupingsOutput - The return type for the suggestAppGroupings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAppGroupingsInputSchema = z.object({
  appList: z
    .array(z.string())
    .describe('A list of application names to group.'),
  industry: z
    .string()
    .describe('The industry for which the apps are being grouped.'),
});
export type SuggestAppGroupingsInput = z.infer<typeof SuggestAppGroupingsInputSchema>;

const SuggestAppGroupingsOutputSchema = z.object({
  suggestedGroupings: z
    .array(z.object({groupName: z.string(), apps: z.array(z.string())}))
    .describe('Suggested groupings of applications.'),
});
export type SuggestAppGroupingsOutput = z.infer<typeof SuggestAppGroupingsOutputSchema>;

export async function suggestAppGroupings(
  input: SuggestAppGroupingsInput
): Promise<SuggestAppGroupingsOutput> {
  return suggestAppGroupingsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAppGroupingsPrompt',
  input: {schema: SuggestAppGroupingsInputSchema},
  output: {schema: SuggestAppGroupingsOutputSchema},
  prompt: `You are an expert in application organization and discovery.

  Given the following list of applications and the industry they are used in, suggest alternative groupings of the applications that would make sense for users.

  Industry: {{{industry}}}
  Applications: {{#each appList}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Return the suggested groupings in JSON format.
  `,
});

const suggestAppGroupingsFlow = ai.defineFlow(
  {
    name: 'suggestAppGroupingsFlow',
    inputSchema: SuggestAppGroupingsInputSchema,
    outputSchema: SuggestAppGroupingsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
