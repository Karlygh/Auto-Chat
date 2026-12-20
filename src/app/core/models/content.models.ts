/** Modelos de dominio del asistente de WhatsApp (lenguaje de negocio, no técnico). */

export type Sender = 'client' | 'assistant';

export interface ChatMessage {
  id: number;
  from: Sender;
  text: string;
  time: string;
}

export interface CalendarEvent {
  id: number;
  title: string;
  client: string;
  day: string; // p. ej. "mar 23 dic"
  start: string; // "10:30"
  end: string; // "11:15"
}

export interface PlanFeature {
  label: string;
  included: boolean;
}

export interface PricingPlan {
  id: 'basico' | 'profesional' | 'premium';
  name: string;
  tagline: string;
  priceHint: string;
  highlighted: boolean;
  cta: string;
  features: PlanFeature[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  business: string;
}

export interface UseCase {
  sector: string;
  icon: string;
  benefit: string;
}

export interface Step {
  order: number;
  title: string;
  description: string;
}
