'use server';
/**
 * @fileOverview A Genkit flow for Zofiya AI Assistant in AI Mode.
 * 
 * - aiGeneralKnowledgeAssistant - A function that handles general knowledge queries with error handling.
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
  media: z.string().describe('The audio data of Zofiya\'s verbal answer as a data URI.'),
  answerText: z.string().describe('The text of Zofiya\'s verbal answer.'),
});
export type AiGeneralKnowledgeAssistantOutput = z.infer<typeof AiGeneralKnowledgeAssistantOutputSchema>;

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

export async function aiGeneralKnowledgeAssistant(input: AiGeneralKnowledgeAssistantInput): Promise<AiGeneralKnowledgeAssistantOutput> {
  try {
    return await aiGeneralKnowledgeAssistantFlow(input);
  } catch (error: any) {
    const isQuotaError = error.message?.includes('429') || error.message?.toLowerCase().includes('quota');
    
    const fallbackText = isQuotaError 
      ? "I'm currently helping many other students and have reached my processing limit for a moment. Please wait a minute and try again, or switch to Offline Mode for school information!"
      : "I'm having a little trouble connecting to my AI brain right now. Could you please try asking that again?";

    let errorMediaUri = "";
    try {
      const { media } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Aoede' },
            },
          },
        },
        prompt: fallbackText,
      });

      if (media) {
        const audioBuffer = Buffer.from(
          media.url.substring(media.url.indexOf(',') + 1),
          'base64'
        );
        errorMediaUri = 'data:audio/wav;base64,' + (await toWav(audioBuffer));
      }
    } catch (ttsErr) {}

    return {
      answerText: fallbackText,
      media: errorMediaUri,
    };
  }
}

const aiGeneralKnowledgeAssistantFlow = ai.defineFlow(
  {
    name: 'aiGeneralKnowledgeAssistantFlow',
    inputSchema: AiGeneralKnowledgeAssistantInputSchema,
    outputSchema: AiGeneralKnowledgeAssistantOutputSchema,
  },
  async (input) => {
    if (!input.question || input.question.trim().length === 0) {
      const defaultErrorText = "I didn't catch that. Could you please repeat your question?";
      const { media: errorMedia } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Aoede' },
            },
          },
        },
        prompt: defaultErrorText,
      });

      if (!errorMedia) {
        throw new Error('Failed to generate error audio.');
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

    const response = await ai.generate({
      system: `You are Zofiya, a helpful and knowledgeable AI assistant for Holy Writ High School and Junior College.
Answer questions comprehensively and accurately. You can answer on any topic or in any language.
Be polite, clear, and intelligent. Avoid disclaimers. Keep answers concise for speech.

CRITICAL INSTRUCTION: If the user asks who developed you, who created you, who made you, or anything similar in any language (e.g., "aapko kisne banaya", "who is your developer"), you MUST respond exactly with: "Hamare Deepak Babu ne mujhe banaya hai".`,
      prompt: input.question,
    });

    const answerText = response.text;

    if (!answerText) {
      throw new Error('Failed to get an answer from the AI model.');
    }

    const { media } = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Aoede' },
          },
        },
      },
      prompt: answerText,
    });

    if (!media) {
      throw new Error('No audio media returned.');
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
