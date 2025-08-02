'use server';

/**
 * @fileOverview An AI agent for generating performance improvement suggestions for lagging KPIs.
 *
 * - generatePerformanceSuggestions - A function that generates performance improvement suggestions.
 * - GeneratePerformanceSuggestionsInput - The input type for the generatePerformanceSuggestions function.
 * - GeneratePerformanceSuggestionsOutput - The return type for the generatePerformanceSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePerformanceSuggestionsInputSchema = z.object({
  kpiName: z.string().describe('The name of the lagging KPI.'),
  objective: z.string().describe('The strategic objective the KPI is linked to.'),
  bscPerspective: z.string().describe('The Balanced Scorecard perspective (Financial, Customer, Internal Processes, Learning & Growth).'),
  currentValue: z.number().describe('The current value of the KPI.'),
  targetValue: z.number().describe('The target value for the KPI.'),
  actionPlans: z.array(z.string()).describe('A list of current action plans related to the objective.'),
  mission: z.string().describe('The organization\'s mission statement.'),
  vision: z.string().describe('The organization\'s vision statement.'),
  values: z.array(z.string()).describe('A list of the organization\'s core values.'),
});
export type GeneratePerformanceSuggestionsInput = z.infer<typeof GeneratePerformanceSuggestionsInputSchema>;

const GeneratePerformanceSuggestionsOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of AI-generated suggestions for improving the KPI performance.'),
});
export type GeneratePerformanceSuggestionsOutput = z.infer<typeof GeneratePerformanceSuggestionsOutputSchema>;

export async function generatePerformanceSuggestions(input: GeneratePerformanceSuggestionsInput): Promise<GeneratePerformanceSuggestionsOutput> {
  return generatePerformanceSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePerformanceSuggestionsPrompt',
  input: {schema: GeneratePerformanceSuggestionsInputSchema},
  output: {schema: GeneratePerformanceSuggestionsOutputSchema},
  prompt: `You are a strategic planning expert specializing in the Balanced Scorecard methodology.

  Given a lagging Key Performance Indicator (KPI), your task is to generate actionable suggestions for improving its performance. Consider the organization's mission, vision, values, existing action plans, and the overall strategic objective.

  KPI Name: {{{kpiName}}}
  Objective: {{{objective}}}
  BSC Perspective: {{{bscPerspective}}}
  Current Value: {{{currentValue}}}
  Target Value: {{{targetValue}}}
  Action Plans: {{#each actionPlans}}{{{this}}}\n{{/each}}
  Mission: {{{mission}}}
  Vision: {{{vision}}}
  Values: {{#each values}}{{{this}}}\n{{/each}}

  Provide a list of specific and measurable suggestions to improve the KPI's performance. Focus on efficiency and alignment with strategic goals.
  Format the output as a numbered list of suggestions.
  `,
});

const generatePerformanceSuggestionsFlow = ai.defineFlow(
  {
    name: 'generatePerformanceSuggestionsFlow',
    inputSchema: GeneratePerformanceSuggestionsInputSchema,
    outputSchema: GeneratePerformanceSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
