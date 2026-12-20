import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';

/** Sección 2 · Dolores del negocio (empática, no técnica). */
@Component({
  selector: 'app-problems',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="problema" class="section section--ink">
      <div class="container">
        <span class="eyebrow eyebrow--gold">Te suena, ¿verdad?</span>
        <h2 class="section-title">Cada mensaje sin respuesta es un cliente que ya está llamando a otra puerta.</h2>
        <ul class="pains">
          @for (pain of content.problems; track pain) {
            <li class="pain reveal appReveal">
              <span class="pain__mark" aria-hidden="true">✕</span>
              {{ pain }}
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .eyebrow--gold {
        color: var(--c-gold);
      }
      .pains {
        list-style: none;
        padding: 0;
        margin: 2rem 0 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
        gap: 1rem;
      }
      .pain {
        display: flex;
        gap: 0.8rem;
        align-items: baseline;
        background: rgba(251, 247, 241, 0.06);
        border: 1px solid rgba(251, 247, 241, 0.16);
        border-radius: 14px;
        padding: 1.1rem 1.2rem;
        font-size: 1.02rem;
      }
      .pain__mark {
        color: var(--c-accent);
        font-weight: 700;
      }
    `,
  ],
})
export class ProblemsComponent {
  readonly content = inject(ContentService);
}
