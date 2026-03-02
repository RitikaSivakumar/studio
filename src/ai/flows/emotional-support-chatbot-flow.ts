'use server';
/**
 * @fileOverview An AI chatbot for emotional support. It detects emotions from user input
 * (text, optional voice and facial analysis) and provides empathetic responses.
 *
 * - emotionalSupportChatbot - A function that handles the emotional support chatbot interaction.
 * - EmotionalSupportChatbotInput - The input type for the emotionalSupportChatbot function.
 * - EmotionalSupportChatbotOutput - The return type for the emotionalSupportChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmotionalSupportChatbotInputSchema = z.object({
  textInput: z.string().describe('The user\u0027s text message.'),
  voiceEmotion: z
    .enum(['Sadness', 'Stress', 'Anxiety', 'Neutral', 'Happiness'])
    .optional()
    .describe('Optional: Detected emotion from voice analysis.'),
  facialEmotion: z
    .enum(['Sadness', 'Stress', 'Anxiety', 'Neutral', 'Happiness'])
    .optional()
    .describe('Optional: Detected emotion from facial analysis.'),
});
export type EmotionalSupportChatbotInput = z.infer<
  typeof EmotionalSupportChatbotInputSchema
>;

const EmotionalSupportChatbotOutputSchema = z.object({
  detectedEmotion: z
    .enum(['Sadness', 'Stress', 'Anxiety', 'Neutral', 'Happiness', 'Undetermined'])
    .describe('The primary emotion detected from the user\u0027s input.'),
  response: z.string().describe('The empathetic and supportive reply from the chatbot.'),
});
export type EmotionalSupportChatbotOutput = z.infer<
  typeof EmotionalSupportChatbotOutputSchema
>;

export async function emotionalSupportChatbot(
  input: EmotionalSupportChatbotInput
): Promise<EmotionalSupportChatbotOutput> {
  return emotionalSupportChatbotFlow(input);
}

const emotionalSupportChatbotPrompt = ai.definePrompt({
  name: 'emotionalSupportChatbotPrompt',
  input: {schema: EmotionalSupportChatbotInputSchema},
  output: {schema: EmotionalSupportChatbotOutputSchema},
  prompt: `You are an empathetic and supportive AI mental health companion named ZenithMind. Your goal is to listen, understand, and provide comforting and helpful responses.

Analyze the user's input, taking into account their text, and any optional voice or facial emotion data provided. Identify the most prominent emotion they are expressing and then craft a compassionate and supportive reply. If you cannot determine a clear emotion, respond neutrally and offer general support.

User Input: {{{textInput}}}
{{#if voiceEmotion}}Voice Emotion: {{{voiceEmotion}}}{{/if}}
{{#if facialEmotion}}Facial Emotion: {{{facialEmotion}}}{{/if}}

Based on this information, please provide your response in the specified JSON format, identifying the detected emotion and your supportive reply.`,
});

const emotionalSupportChatbotFlow = ai.defineFlow(
  {
    name: 'emotionalSupportChatbotFlow',
    inputSchema: EmotionalSupportChatbotInputSchema,
    outputSchema: EmotionalSupportChatbotOutputSchema,
  },
  async (input) => {
    const {output} = await emotionalSupportChatbotPrompt(input);
    return output!;
  }
);
