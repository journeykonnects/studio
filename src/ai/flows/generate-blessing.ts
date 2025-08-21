'use server';

/**
 * @fileOverview Blessing generation flow for donors.
 *
 * - generateBlessing - Generates a personalized thank you message with blessings for the donor.
 * - GenerateBlessingInput - The input type for the generateBlessing function.
 * - GenerateBlessingOutput - The return type for the generateBlessing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlessingInputSchema = z.object({
  donorName: z.string().describe('The name of the donor.'),
});

export type GenerateBlessingInput = z.infer<typeof GenerateBlessingInputSchema>;

const GenerateBlessingOutputSchema = z.object({
  blessing: z.string().describe('A personalized thank you message with blessings for the donor.'),
});

export type GenerateBlessingOutput = z.infer<typeof GenerateBlessingOutputSchema>;

export async function generateBlessing(input: GenerateBlessingInput): Promise<GenerateBlessingOutput> {
  return generateBlessingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlessingPrompt',
  input: {schema: GenerateBlessingInputSchema},
  output: {schema: GenerateBlessingOutputSchema},
  prompt: `Dearest {{donorName}},

May Lord Ganesha shower you with his choicest blessings on this auspicious occasion of Ganesh Chaturthi. Your generous donation is deeply appreciated and will help us make this festival a joyous and memorable one for all.

May you be blessed with happiness, prosperity, and success in all your endeavors. May Lord Ganesha remove all obstacles from your path and guide you towards a bright and fulfilling future.

Thank you once again for your kindness and support.

With heartfelt gratitude,
[Ganesh Dāna Team]`,
});

const generateBlessingFlow = ai.defineFlow(
  {
    name: 'generateBlessingFlow',
    inputSchema: GenerateBlessingInputSchema,
    outputSchema: GenerateBlessingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
