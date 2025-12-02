import type { Answers } from '../types';

const N8N_WEBHOOK_URL = (process.env.N8N_WEBHOOK_URL as string) || 'https://ai.muze.cl/webhook/muzediagnosis';

type EventType = 'lead_captured' | 'diagnosis_success' | 'diagnosis_failed';

interface WebhookPayload {
  event_type: EventType;
  email: string;
  name: string;
  empresa: string;
  answers: Answers;
  report?: string; // Only for diagnosis_success
  error?: string;  // Only for diagnosis_failed
  timestamp: string;
}

async function sendToWebhook(payload: WebhookPayload): Promise<void> {
  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Webhook call failed: ${response.status} ${errorBody}`);
      // We don't throw here to avoid disrupting the user flow if logging fails
    } else {
      console.log(`Event ${payload.event_type} sent to N8N successfully.`);
    }
  } catch (error) {
    console.error('Error sending to N8N webhook:', error);
  }
}

export async function saveLead(answers: Answers): Promise<void> {
  await sendToWebhook({
    event_type: 'lead_captured',
    email: answers.email,
    name: answers.nombre,
    empresa: answers.empresa,
    answers,
    timestamp: new Date().toISOString(),
  });
}

export async function sendReport(answers: Answers, report: string): Promise<void> {
  await sendToWebhook({
    event_type: 'diagnosis_success',
    email: answers.email,
    name: answers.nombre,
    empresa: answers.empresa,
    answers,
    report,
    timestamp: new Date().toISOString(),
  });
}

export async function logError(answers: Answers, error: string): Promise<void> {
  await sendToWebhook({
    event_type: 'diagnosis_failed',
    email: answers.email,
    name: answers.nombre,
    empresa: answers.empresa,
    answers,
    error,
    timestamp: new Date().toISOString(),
  });
}