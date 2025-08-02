'use server';

import { generatePerformanceSuggestions, type GeneratePerformanceSuggestionsInput } from '@/ai/flows/generate-performance-suggestions';

export async function getSuggestionsAction(input: GeneratePerformanceSuggestionsInput) {
  try {
    const result = await generatePerformanceSuggestions(input);
    return { success: true, suggestions: result.suggestions };
  } catch (error) {
    console.error('AI suggestion generation failed:', error);
    return { success: false, error: 'An unexpected error occurred while generating suggestions. Please try again later.' };
  }
}
