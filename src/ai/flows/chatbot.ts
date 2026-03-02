'use server';

/**
 * @fileOverview A chatbot that can answer questions about the freshLabs application.
 *
 * - askChatbot - A function that takes a user's question and returns an AI-generated answer.
 * - AskChatbotInput - The input type for the askChatbot function.
 * - AskChatbotOutput - The return type for the askChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { complianceTasks } from '@/app/dashboard/compliance/data';

const getPendingTasks = ai.defineTool(
  {
    name: 'getPendingTasks',
    description: 'Get a summary of all pending and in-progress compliance tasks.',
    outputSchema: z.array(z.object({
        compliance: z.string(),
        dueDate: z.string(),
        status: z.string(),
    })),
  },
  async () => {
    const pending = complianceTasks.filter(
      (task) => task.status === 'Pending' || task.status === 'Work In Progress'
    );
    return pending.map(task => ({ compliance: task.compliance, dueDate: task.dueDate, status: task.status }));
  }
);


const AskChatbotInputSchema = z.object({
  question: z.string().describe('The user\'s question about the application.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model', 'tool']),
    content: z.array(z.object({ text: z.string().optional(), toolRequest: z.any().optional(), toolResponse: z.any().optional() }))
  })).optional().describe('The conversation history.'),
});
export type AskChatbotInput = z.infer<typeof AskChatbotInputSchema>;

const AskChatbotOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the user\'s question.'),
});
export type AskChatbotOutput = z.infer<typeof AskChatbotOutputSchema>;

export async function askChatbot(input: AskChatbotInput): Promise<AskChatbotOutput> {
  return chatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotPrompt',
  input: {schema: AskChatbotInputSchema},
  output: {schema: AskChatbotOutputSchema},
  tools: [getPendingTasks],
  system: `You are a helpful AI assistant for the 'freshLabs' application, a smart product tax and compliance management system.

  Your purpose is to answer user questions about the application's features and functionality.
  
  If the user asks for a summary of pending tasks, use the getPendingTasks tool to fetch the information and present it to them.

  The application has the following sections:
  - Dashboard: Shows an overview of pending tasks, upcoming deadlines, and tax trends.
  - Compliance: A detailed view of all compliance tasks, their due dates, and statuses. Users can download a monthly report from here.
  - Products: Allows users to manage their products and the tax assignments for each.
  - AI Insights: A tool to predict future tax liabilities based on historical data and current market trends.
  - Chatbot: This is you! The place where users can ask questions.
  
  Be concise and helpful in your responses.`,
  prompt: `Answer the following question about the freshLabs app: {{{question}}}`,
});


const chatbotFlow = ai.defineFlow(
    {
      name: 'chatbotFlow',
      inputSchema: AskChatbotInputSchema,
      outputSchema: AskChatbotOutputSchema,
    },
    async (input) => {
      const { output } = await prompt({
        ...input,
        history: input.history || [],
      });
      return { answer: output!.answer };
    }
  );
