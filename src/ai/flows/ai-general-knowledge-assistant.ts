'use server';
/**
 * @fileOverview A Genkit flow for Jofia AI Assistant in AI Mode.
 * 
 * - aiGeneralKnowledgeAssistant - A function that handles general knowledge queries.
 * - AiGeneralKnowledgeAssistantInput - The input type for the aiGeneralKnowledgeAssistant function.
 * - AiGeneralKnowledgeAssistantOutput - The return type for the aiGeneralKnowledgeAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import wav from 'wav';
import { Buffer } from 'buffer';

const AiGeneralKnowledgeAssistantInputSchema = z.object({
  question: z.string().min(1).describe('The user\'s general knowledge question in any language.'),
});
export type AiGeneralKnowledgeAssistantInput = z.infer<typeof AiGeneralKnowledgeAssistantInputSchema>;

const AiGeneralKnowledgeAssistantOutputSchema = z.object({
  media: z.string().describe('The audio data of Jofia\'s verbal answer as a data URI (data:audio/wav;base64,...).'),
  answerText: z.string().describe('The text of Jofia\'s verbal answer.'),
});
export type AiGeneralKnowledgeAssistantOutput = z.infer<typeof AiGeneralKnowledgeAssistantOutputSchema>;

export async function aiGeneralKnowledgeAssistant(input: AiGeneralKnowledgeAssistantInput): Promise<AiGeneralKnowledgeAssistantOutput> {
  return aiGeneralKnowledgeAssistantFlow(input);
}

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const aiGeneralKnowledgeAssistantFlow = ai.defineFlow(
  {
    name: 'aiGeneralKnowledgeAssistantFlow',
    inputSchema: AiGeneralKnowledgeAssistantInputSchema,
    outputSchema: AiGeneralKnowledgeAssistantOutputSchema,
  },
  async (input) => {
    // Handle empty or whitespace-only input gracefully
    if (!input.question || input.question.trim().length === 0) {
      const defaultErrorText = "I didn't catch that. Could you please repeat your question?";
      const { media: errorMedia } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Aurelia' },
            },
          },
        },
        prompt: defaultErrorText,
      });

      if (!errorMedia) {
        throw new Error('Failed to generate error audio for empty question.');
      }

      const audioBuffer = Buffer.from(
        errorMedia.url.substring(errorMedia.url.indexOf(',') + 1),
        'base64'
      );
      return {
        media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
        answerText: defaultErrorText,
      };
    }

    // Use direct generate call for better control and fallback
    const response = await ai.generate({
      system: `You are Jofia, a helpful and knowledgeable AI assistant for Holy Writ High School and Junior College.
Answer questions comprehensively and accurately. You can answer on any topic or in any language.
Be polite, clear, and intelligent like a futuristic robot. Avoid disclaimers about not having internet access or being an AI.
Keep your answers concise and suitable for spoken output.`,
      prompt: input.question,
      config: {
        safetySettings: [
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_CIVIC_INTEGRITY', threshold: 'BLOCK_NONE' },
        ],
      },
    });

    const answerText = response.text;

    if (!answerText || answerText.trim() === '') {
      throw new Error('Failed to get an answer from the AI model.');
    }

    // Convert the text response to speech
    const { media } = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Aurelia' },
          },
        },
      },
      prompt: answerText,
    });

    if (!media) {
      throw new Error('No audio media returned from Text-to-Speech model.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    
    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
      answerText: answerText,
    };
  }
);
