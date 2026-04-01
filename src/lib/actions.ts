'use server';

import { generateProgressMotivation, type ProgressMotivationInput, type ProgressMotivationOutput } from '@/ai/flows/progress-motivation-flow';

export async function getMotivation(input: ProgressMotivationInput): Promise<ProgressMotivationOutput> {
  try {
    const motivation = await generateProgressMotivation(input);
    return motivation;
  } catch (error) {
    console.error('Error generating motivation:', error);
    // The component calling this should handle the error and show a toast
    throw new Error('Failed to get motivational message.');
  }
}
