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
  id: 'inicial' | 'suscripcion';
  name: string;
  tagline: string;
  price: string;
  priceHint: string;
  highlighted: boolean;
  cta: string;
  features: PlanFeature[];
}

export interface FlowNode {
  kind: 'client' | 'ai' | 'data' | 'cal' | 'pc';
  title: string;
  text: string;
  icon: string; // path SVG 24x24, vacío para el nodo de chat
}

export interface FlowExample {
  id: string;
  label: string; // "Ejemplo 1"
  sector: string; // contexto del negocio
  nodes: FlowNode[];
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
