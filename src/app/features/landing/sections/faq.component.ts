import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { FaqItem } from '@core/models/content.models';

/** Sección 11 · FAQ acordeón accesible. */
@Component({
  selector: 'app-faq',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="faq" class="section section--alt">
      <div class="container container--narrow">
        <span class="eyebrow">Preguntas frecuentes</span>
        <h2 class="section-title">Dudas normales de dueño de negocio. Respuestas claras.</h2>

        <div class="faqs">
          @for (item of content.faqs; track item.question) {
            <details class="faq" [open]="isOpen(item)">
              <summary (click)="toggle(item, $event)">
                {{ item.question }}
                <span class="faq__icon" aria-hidden="true">{{ isOpen(item) ? '−' : '+' }}</span>
              </summary>
              <p>{{ item.answer }}</p>
            </details>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .container--narrow {
        width: min(820px, 92vw);
      }
      .faqs {
        margin-top: 2rem;
        display: grid;
        gap: 0.8rem;
      }
      .faq {
        background: #fff;
        border: 1px solid var(--c-line);
        border-radius: 16px;
        padding: 1rem 1.2rem;
        box-shadow: var(--shadow-soft);
      }
      summary {
        cursor: pointer;
        font-weight: 600;
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        list-style: none;
      }
      summary::-webkit-details-marker {
        display: none;
      }
      .faq__icon {
        color: var(--c-accent);
        font-size: 1.2rem;
      }
      p {
        margin: 0.8rem 0 0;
        color: var(--c-ink-soft);
      }
    `,
  ],
})
export class FaqComponent {
  readonly content = inject(ContentService);
  private readonly open = signal<FaqItem | null>(null);

  isOpen(item: FaqItem): boolean {
    return this.open() === item;
  }

  toggle(item: FaqItem, event: Event): void {
    event.preventDefault();
    this.open.set(this.isOpen(item) ? null : item);
  }
}
