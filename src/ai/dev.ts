import { config } from 'dotenv';
config();

import '@/ai/flows/answer-service-inquiries.ts';
import '@/ai/flows/provide-web-dev-info.ts';
import '@/ai/flows/spell-check.ts';
