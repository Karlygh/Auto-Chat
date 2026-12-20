import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';

/** Sección 4 · Cómo funciona, en 6 pasos muy simples. */
@Component({
  selector: 'app-how-it-works',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="como-funciona" class="section section--alt">
      <div class="container">
        <span class="eyebrow">Cómo funciona</span>
        <h2 class="section-title">Del “hola” de un cliente a tu agenda. Sin tocar nada.</h2>
        <ol class="steps">
          @for (step of content.steps; track step.order) {
            <li class="step reveal appReveal">
              <span class="step__num">{{ step.order }}</span>
              <div>
                <h3>{{ step.title }}</h3>
                <p>{{ step.description }}</p>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: [
    `
      .steps {
        list-style: none;
        margin: 2rem 0 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
        gap: 1.2rem;
        counter-reset: step;
      }
      .step {
        display: flex;
        gap: 1rem;
        background: #fff;
        border: 1px solid var(--c-line);
        border-radius: var(--r-card);
        padding: 1.3rem;
        box-shadow: var(--shadow-soft);
      }
      .step__num {
        flex: 0 0 auto;
        width: 2.4rem;
        height: 2.4rem;
        border-radius: 50%;
        background: var(--c-ink);
        color: var(--c-bg);
        display: grid;
        place-items: center;
        font-family: var(--f-display);
        font-weight: 700;
      }
      h3 {
        font-size: 1.05rem;
        margin-bottom: 0.3rem;
      }
      p {
        margin: 0;
        color: var(--c-muted);
        font-size: 0.95rem;
      }
    `,
  ],
})
export class HowItWorksComponent {
  readonly content = inject(ContentService);
}
