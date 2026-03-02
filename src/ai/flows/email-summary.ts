'use server';
/**
 * @fileOverview An AI-powered email summary generator.
 *
 * - generateEmailSummary - A function that creates a summary of application activity.
 * - sendEmail - A Genkit tool to simulate sending an email.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { products as productData } from '@/app/dashboard/products/data';
import { complianceTasks } from '@/app/dashboard/compliance/data';

const sendEmail = ai.defineTool(
  {
    name: 'sendEmail',
    description: 'Send an email to a specified recipient with a subject and body.',
    inputSchema: z.object({
      to: z.string().email().describe('The recipient\'s email address.'),
      subject: z.string().describe('The subject line of the email.'),
      body: z.string().describe('The HTML content of the email body.'),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      message: z.string(),
    }),
  },
  async (input) => {
    console.log('Simulating sending email:');
    console.log(`To: ${input.to}`);
    console.log(`Subject: ${input.subject}`);
    console.log('---');
    console.log(input.body);
    console.log('---');
    // In a real app, this would integrate with an email service like SendGrid or Nodemailer.
    return {
      success: true,
      message: `Email successfully sent to ${input.to}`,
    };
  }
);

const EmailSummaryInputSchema = z.object({
    recipient: z.string().email(),
});
export type EmailSummaryInput = z.infer<typeof EmailSummaryInputSchema>;

const EmailSummaryOutputSchema = z.object({
  confirmation: z.string(),
});
export type EmailSummaryOutput = z.infer<typeof EmailSummaryOutputSchema>;

export async function generateEmailSummary(input: EmailSummaryInput): Promise<EmailSummaryOutput> {
    return emailSummaryFlow(input);
}


const emailSummaryFlow = ai.defineFlow(
  {
    name: 'emailSummaryFlow',
    inputSchema: EmailSummaryInputSchema,
    outputSchema: EmailSummaryOutputSchema,
  },
  async (input) => {
    // In a real application, you'd fetch this data from a database.
    // We'll use the static data for this demonstration.
    const newProducts = productData.slice(0, 2); // Get the first 2 products as "new"
    const pendingTasks = complianceTasks.filter(task => task.status === 'Pending' || task.status === 'Work In Progress');
    const completedTasks = complianceTasks.filter(task => task.status === 'Completed');

    // Create a text-based summary for the AI to process
    const summaryContext = `
      New Products Added:
      ${newProducts.map(p => `- ${p.name} (Total: ${p.total.toFixed(2)})`).join('\n')}

      Pending/In-Progress Compliance Tasks:
      ${pendingTasks.map(t => `- ${t.compliance} (Due: ${t.dueDate}, Status: ${t.status})`).join('\n')}

      Recently Completed Tasks:
      ${completedTasks.slice(0, 3).map(t => `- ${t.compliance} (Status: ${t.status})`).join('\n')}
    `;

    const prompt = `
        You are an AI assistant for the 'freshLabs' app. Your task is to generate a concise and professional email summary based on the provided data and send it using the sendEmail tool.

        The recipient is: ${input.recipient}

        Here is the data to summarize:
        ${summaryContext}

        Generate a suitable subject line and an HTML body for the email. The body should be well-formatted with headings for each section. Then, call the sendEmail tool.
    `;
    
    const { output } = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-2.5-flash',
      tools: [sendEmail],
    });

    const toolResponse = output?.message.content.find(part => part.toolResponse);
    if (toolResponse && toolResponse.toolResponse) {
        const responseData = toolResponse.toolResponse.parts[0].toolResponse;
        if(responseData.name === 'sendEmail' && responseData.output.success) {
            return { confirmation: responseData.output.message };
        }
    }

    return { confirmation: "Could not generate or send the email summary." };
  }
);
