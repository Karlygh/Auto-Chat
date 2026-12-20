import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { MarketingService } from '@core/services/marketing.service';

/** Sección 9 · Planes comerciales (Básico / Profesional / Premium). */
@Component({
  selector: 'app-pricing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="planes" class="section section--alt">
      <div class="container">
        <span class="eyebrow">Planes</span>
        <h2 class="section-title">Elige cuánto quieres automatizar hoy.</h2>

        <div class="plans">
          @for (plan of content.plans; track plan.id) {
            <article class="plan" [class.plan--featured]="plan.highlighted">
              @if (plan.highlighted) {
                <span class="plan__badge">El más elegido</span>
              }
              <h3>{{ plan.name }}</h3>
              <p class="plan__tagline">{{ plan.tagline }}</p>
              <p class="plan__price">
                Precio a medida <small>{{ plan.priceHint }}</small>
              </p>
              <ul class="plan__features">
                @for (f of plan.features; track f.label) {
                  <li [class.off]="!f.included">
                    {{ f.included ? '✓' : '—' }} {{ f.label }}
                  </li>
                }
              </ul>
              <a class="btn plan__cta"
                 [class.btn--primary]="plan.highlighted"
                 [class.btn--ghost]="!plan.highlighted"
                 [href]="waLink(plan.name)"
                 (click)="marketing.requestDemo('plan:' + plan.id)">
                {{ plan.cta }}
              </a>
            </article>
          }
        </div>

        <p class="setup">{{ content.setupNote }}</p>
      </div>
    </section>
  `,
  styles: [
    `
      .plans {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
        gap: 1.4rem;
        margin-top: 2.4rem;
        align-items: stretch;
      }
      .plan {
        position: relative;
        background: #fff;
        border: 1px solid var(--c-line);
        border-radius: var(--r-card);
        padding: 2rem 1.7rem;
        box-shadow: var(--shadow-soft);
        display: flex;
        flex-direction: column;
      }
      .plan--featured {
        border: 2px solid var(--c-accent);
        transform: translateY(-6px);
      }
      .plan__badge {
        position: absolute;
        top: -0.85rem;
        left: 50%;
        transform: translateX(-50%);
        background: var(--c-accent);
        color: #fff;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        border-radius: var(--r-pill);
        padding: 0.3rem 0.9rem;
      }
      h3 {
        font-family: var(--f-display);
        font-size: 1.5rem;
        margin-bottom: 0.2rem;
      }
      .plan__tagline {
        color: var(--c-muted);
        font-size: 0.92rem;
      }
      .plan__price {
        font-weight: 700;
        margin: 1rem 0;
      }
      .plan__price small {
        display: block;
        font-weight: 400;
        color: var(--c-muted);
      }
      .plan__features {
        list-style: none;
        padding: 0;
        margin: 0 0 1.6rem;
        flex: 1;
      }
      .plan__features li {
        padding: 0.35rem 0;
        border-bottom: 1px dashed var(--c-sand);
        font-size: 0.92rem;
      }
      .plan__features .off {
        color: var(--c-muted);
        opacity: 0.6;
      }
      .plan__cta {
        width: 100%;
      }
      .setup {
        margin-top: 2rem;
        text-align: center;
        color: var(--c-muted);
        font-size: 0.92rem;
      }
    `,
  ],
})
export class PricingComponent {
  readonly content = inject(ContentService);
  readonly marketing = inject(MarketingService);

  waLink(plan: string): string {
    return this.marketing.waLink(`Hola, me interesa el plan ${plan} para mi negocio.`);
  }
}
