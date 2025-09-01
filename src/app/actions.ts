'use server';

import { answerServiceInquiries } from '@/ai/flows/answer-service-inquiries';
import { provideWebDevInfo } from '@/ai/flows/provide-web-dev-info';
import { spellCheck } from '@/ai/flows/spell-check';

// Simple keyword-based routing for the AI queries.
const serviceKeywords = [
  'service', 'offering', 'price', 'cost', 'contact', 'project', 'hire', 
  'build a website', 'e-commerce', 'maintenance', 'chohan space'
];

export async function getAiResponse(query: string): Promise<{answer: string, isServiceQuery: boolean}> {
  const lowerCaseQuery = query.toLowerCase();
  const isServiceQuery = serviceKeywords.some(keyword => lowerCaseQuery.includes(keyword));

  try {
    let responseText;
    if (isServiceQuery) {
      const response = await answerServiceInquiries({ query });
      responseText = response.answer;
    } else {
      const response = await provideWebDevInfo({ query });
      responseText = response.answer;
    }

    const correctedResponse = await spellCheck({ text: responseText });

    return { answer: correctedResponse.correctedText, isServiceQuery: isServiceQuery };

  } catch (error) {
    console.error('AI Flow Error:', error);
    return { 
      answer: "I'm sorry, but I encountered an issue while processing your request. Please try rephrasing your question or check back later.",
      isServiceQuery: isServiceQuery
    };
  }
}
