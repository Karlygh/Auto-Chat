import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { AssistantService } from '@core/services/assistant.service';

/** Sección 5 · Demo visual: móvil (WhatsApp) + portátil (Google Calendar). */
@Component({
  selector: 'app-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="demo" class="section">
      <div class="container">
        <span class="eyebrow">Demo en vivo</span>
        <h2 class="section-title">
          El cliente agenda desde WhatsApp y tú lo ves al instante en tu ordenador.
        </h2>

        <div class="stage">
          <!-- Móvil -->
          <div class="device device--phone" role="img"
               [attr.aria-label]="'Conversación de WhatsApp de ejemplo con ' + assistant.messages().length + ' mensajes'">
            <div class="phone__header">
              <span class="dot"></span> Clínica Ejemplo · WhatsApp Business
            </div>
            <div class="thread">
              @for (msg of assistant.messages(); track msg.id) {
                <p class="bubble" [class.bubble--out]="msg.from === 'assistant'">
                  {{ msg.text }} <small>{{ msg.time }}</small>
                </p>
              } @empty {
                <p class="hint">Pulsa “Reproducir demo” para ver la conversación real.</p>
              }
            </div>
          </div>

          <!-- Flecha sincronización -->
          <div class="sync" aria-hidden="true">
            <span class="sync__arrow">⟶</span>
            <span class="sync__label">Google Calendar<br />en tiempo real</span>
          </div>

          <!-- Portátil -->
          <div class="device device--laptop" role="img"
               aria-label="Agenda del negocio en Google Calendar reflejando las citas creadas por WhatsApp">
            <div class="screen">
              <div class="screen__bar">Agenda del negocio · PC</div>
              @for (ev of assistant.events(); track ev.id) {
                <div class="event">
                  <b>{{ ev.start }}–{{ ev.end }}</b> · {{ ev.title }}
                  <span>{{ ev.client }} · {{ ev.day }}</span>
                </div>
              } @empty {
                <div class="event event--ghost">Sin citas nuevas todavía…</div>
              }
              @if (assistant.events().length) {
                <p class="event event--ok">✅ {{ assistant.events().length }} citas creadas sin trabajo manual</p>
              }
            </div>
          </div>
        </div>

        <div class="controls">
          <button class="btn btn--primary" type="button" (click)="play()"
                  [disabled]="assistant.running()">
            {{ assistant.running() ? 'Demo en curso…' : '▶ Reproducir demo' }}
          </button>
          <button class="btn btn--ghost" type="button" (click)="showAll()">
            Ver resultado final
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .stage {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: clamp(1rem, 4vw, 3rem);
        flex-wrap: wrap;
        margin-top: 2.4rem;
      }
      .device--phone {
        width: min(300px, 86vw);
        background: #fff;
        border: 1px solid var(--c-line);
        border-radius: 26px;
        box-shadow: var(--shadow-lift);
        overflow: hidden;
      }
      .phone__header {
        background: var(--c-forest);
        color: #fff;
        font-size: 0.8rem;
        font-weight: 600;
        padding: 0.7rem 0.9rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #7ed07e;
      }
      .thread {
        min-height: 300px;
        max-height: 340px;
        overflow-y: auto;
        padding: 0.9rem;
        background: var(--c-bg-alt);
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .bubble {
        margin: 0;
        font-size: 0.82rem;
        line-height: 1.45;
        background: #fff;
        border-radius: 12px;
        border-bottom-left-radius: 3px;
        padding: 0.55rem 0.7rem;
        max-width: 92%;
        box-shadow: 0 4px 10px -6px rgba(0, 0, 0, 0.25);
        animation: pop 0.3s ease;
      }
      .bubble--out {
        align-self: flex-end;
        background: #dcefd8;
        border-radius: 12px;
        border-bottom-right-radius: 3px;
      }
      .bubble small {
        opacity: 0.55;
        font-size: 0.65rem;
        display: block;
        text-align: right;
      }
      .hint {
        color: var(--c-muted);
        font-size: 0.85rem;
        text-align: center;
        margin-top: 40%;
      }
      .sync {
        display: grid;
        justify-items: center;
        gap: 0.3rem;
        color: var(--c-accent);
        font-size: 0.8rem;
        text-align: center;
      }
      .sync__arrow {
        font-size: 2rem;
        animation: pulse 1.8s ease infinite;
      }
      .device--laptop {
        width: min(380px, 92vw);
        background: var(--c-ink);
        padding: 12px 12px 18px;
        border-radius: 14px;
        box-shadow: var(--shadow-lift);
      }
      .screen {
        background: #fff;
        border-radius: 6px;
        padding: 0.9rem;
        min-height: 260px;
      }
      .screen__bar {
        font-size: 0.75rem;
        font-weight: 700;
        color: var(--c-muted);
        letter-spacing: 0.06em;
        text-transform: uppercase;
        margin-bottom: 0.7rem;
      }
      .event {
        border-left: 4px solid var(--c-accent);
        background: color-mix(in srgb, var(--c-accent) 8%, white);
        border-radius: 6px;
        padding: 0.5rem 0.7rem;
        font-size: 0.82rem;
        margin-bottom: 0.5rem;
        animation: pop 0.35s ease;
      }
      .event span {
        display: block;
        color: var(--c-muted);
        font-size: 0.72rem;
      }
      .event--ghost {
        border-color: var(--c-line);
        background: transparent;
        color: var(--c-muted);
      }
      .event--ok {
        border-color: var(--c-forest);
        background: color-mix(in srgb, var(--c-forest) 8%, white);
      }
      .controls {
        display: flex;
        gap: 0.9rem;
        justify-content: center;
        margin-top: 2rem;
        flex-wrap: wrap;
      }
      @keyframes pop {
        from {
          opacity: 0;
          transform: translateY(8px) scale(0.97);
        }
      }
      @keyframes pulse {
        50% {
          transform: translateX(6px);
        }
      }
    `,
  ],
})
export class DemoComponent implements OnDestroy {
  readonly assistant = inject(AssistantService);

  play(): void {
    this.assistant.play();
  }

  showAll(): void {
    this.assistant.showAll();
  }

  ngOnDestroy(): void {
    this.assistant.reset();
  }
}
