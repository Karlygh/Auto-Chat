import { Injectable, signal } from '@angular/core';

/** Punto único de verdad del mensaje comercial y enlaces de conversión. */
@Injectable({ providedIn: 'root' })
export class MarketingService {
  readonly brand = 'NUDÉ Asistentes';
  readonly promise =
    'Tu WhatsApp responde, agenda y vende por ti, incluso cuando no estás delante.';
  readonly whatsappNumber = '+34600000000';

  /** Mensajes capturados para seguimiento (en producción: CRM / analítica). */
  readonly leadRequests = signal<{ source: string; at: Date }[]>([]);

  waLink(prefill?: string): string {
    const num = this.whatsappNumber.replace(/[^0-9]/g, '');
    const text = prefill ? `?text=${encodeURIComponent(prefill)}` : '';
    return `https://wa.me/${num}${text}`;
  }

  requestDemo(source: string): void {
    this.leadRequests.update((list) => [...list, { source, at: new Date() }]);
  }
}
