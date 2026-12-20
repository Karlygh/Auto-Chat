import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { CardComponent } from '@shared/ui/card.component';

/** Secciones 6 y 7 · Beneficios comerciales + funcionalidades del servicio. */
@Component({
  selector: 'app-benefits',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardComponent],
  template: `
    <section id="beneficios" class="section section--alt">
      <div class="container">
        <span class="eyebrow">Beneficios</span>
        <h2 class="section-title">Menos mensajes. Más clientes. Tu tiempo de vuelta.</h2>
        <div class="grid grid--4">
          @for (b of content.benefits; track b.title) {
            <ui-card [title]="b.title">
              <p class="muted">{{ b.text }}</p>
            </ui-card>
          }
        </div>

        <div class="features reveal appReveal">
          <h3>Todo lo que incluye tu asistente</h3>
          <ul class="features__list">
            @for (f of content.features; track f) {
              <li>{{ f }}</li>
            }
          </ul>
          <p class="features__note">
            Y si un día hace falta hablar con una persona, el asistente te pasa la conversación
            ya resumida. Tú decides siempre cuándo intervenir.
          </p>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .muted {
        color: var(--c-muted);
        font-size: 0.92rem;
        margin: 0;
      }
      .features {
        margin-top: 3rem;
        background: #fff;
        border: 1px solid var(--c-line);
        border-radius: var(--r-card);
        padding: 2rem;
        box-shadow: var(--shadow-soft);
      }
      h3 {
        font-family: var(--f-display);
      }
      .features__list {
        columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 2rem;
        margin: 1rem 0;
        padding-left: 1.1rem;
      }
      .features__list li {
        margin-bottom: 0.45rem;
        color: var(--c-ink-soft);
      }
      .features__note {
        margin: 0;
        font-size: 0.9rem;
        color: var(--c-muted);
        border-top: 1px dashed var(--c-line);
        padding-top: 1rem;
      }
    `,
  ],
})
export class BenefitsComponent {
  readonly content = inject(ContentService);
}
