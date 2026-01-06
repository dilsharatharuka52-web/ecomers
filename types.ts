
export type Channel = 'Email' | 'WhatsApp' | 'SMS' | 'Messenger';

export interface Ticket {
  id: string;
  customer: string;
  subject: string;
  status: 'automated' | 'pending' | 'escalated';
  channel: Channel;
  timestamp: string;
  summary: string;
}

export interface MetricData {
  name: string;
  tickets: number;
  automated: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}
