import { Injectable, computed, signal } from '@angular/core';
import { ChatMessage, CalendarEvent } from '../models/content.models';

/**
 * Simula el flujo real: el cliente escribe por WhatsApp,
 * el asistente responde, recoge datos, agenda la cita
 * y Google Calendar se actualiza en el ordenador del negocio.
 */
@Injectable({ providedIn: 'root' })
export class AssistantService {
  readonly messages = signal<ChatMessage[]>([]);
  readonly events = signal<CalendarEvent[]>([]);
  readonly running = signal(false);

  private readonly script: Omit<ChatMessage, 'id' | 'time'>[] = [
    { from: 'client', text: 'Hola, ¿tenéis hueco esta semana para una limpieza dental?' },
    {
      from: 'assistant',
      text: '¡Hola! 👋 Sí, tenemos disponibilidad. Trabajo con citas de 45 min. ¿Te va bien el martes 23 a las 10:30?',
    },
    { from: 'client', text: 'Perfecto, ese me viene genial.' },
    {
      from: 'assistant',
      text: 'Genial. Para confirmar necesito tu nombre completo y teléfono de contacto 😊',
    },
    { from: 'client', text: 'Lucía Marín — 600 123 456' },
    {
      from: 'assistant',
      text: 'Listo, Lucía ✅ Tu cita queda reservada: martes 23 · 10:30 · Limpieza dental. Te enviaré un recordatorio un día antes.',
    },
  ];

  /** Tiempo entre mensajes de la demo (ms). Ajustable para testing. */
  stepDelay = 1400;

  readonly nextSlotTime = computed(() => {
    const last = this.events().at(-1);
    return last ? `${last.start} · ${last.day}` : '—';
  });

  reset(): void {
    this.messages.set([]);
    this.events.set([]);
    this.running.set(false);
  }

  /** Reproduce la conversación paso a paso; al final crea la cita en el calendario. */
  play(onStep?: (msg: ChatMessage) => void): void {
    if (this.running()) return;
    this.reset();
    this.running.set(true);
    let delay = 300;
    this.script.forEach((m, i) => {
      setTimeout(() => {
        const msg: ChatMessage = {
          ...m,
          id: i + 1,
          time: this.clockAt(i),
        };
        this.messages.update((list) => [...list, msg]);
        onStep?.(msg);
        if (i === this.script.length - 1) {
          this.bookAppointment();
          this.running.set(false);
        }
      }, delay);
      delay += this.stepDelay;
    });
  }

  /** Muestra toda la conversación de golpe (útil en tests y modo accesible). */
  showAll(): void {
    this.reset();
    this.messages.set(
      this.script.map((m, i) => ({ ...m, id: i + 1, time: this.clockAt(i) })),
    );
    this.bookAppointment();
  }

  private bookAppointment(): void {
    this.events.set([
      {
        id: 1,
        title: 'Limpieza dental',
        client: 'Lucía Marín',
        day: 'mar 23 dic',
        start: '10:30',
        end: '11:15',
      },
      {
        id: 2,
        title: 'Revisión ortodoncia',
        client: 'Marc Puig',
        day: 'mié 24 dic',
        start: '17:00',
        end: '17:45',
      },
    ]);
  }

  private clockAt(step: number): string {
    const base = 9 * 60 + 14; // 09:14
    const mins = base + step * 2;
    const h = String(Math.floor(mins / 60)).padStart(2, '0');
    const m = String(mins % 60).padStart(2, '0');
    return `${h}:${m}`;
  }
}
