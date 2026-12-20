import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { MarketingService } from '@core/services/marketing.service';

/** Sección 1 · Hero principal con composición móvil + PC. */
@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="inicio" class="hero">
      <div class="container hero__inner">
        <div class="hero__copy">
          <span class="eyebrow">{{ content.hero.eyebrow }}</span>
          <h1>{{ content.hero.title }}</h1>
          <p class="hero__subtitle">{{ content.hero.subtitle }}</p>
          <div class="hero__ctas">
            <a class="btn btn--primary" [href]="waLink">
              {{ content.hero.primaryCta }}
            </a>
            <a class="btn btn--ghost" href="#demo">{{ content.hero.secondaryCta }}</a>
          </div>
          <p class="hero__trust">{{ content.hero.trustLine }}</p>
        </div>

        <!-- Composición visual: WhatsApp en el móvil + Google Calendar en el PC -->
        <div class="hero__visual" aria-hidden="true">
          <div class="phone">
            <div class="phone__bar">WhatsApp Business</div>
            <div class="bubble bubble--in">¿Mañana hay hueco a las 9?</div>
            <div class="bubble bubble--out">
              Sí ✅ Reservada: mañana 9:00. La ves ya en tu calendario.
            </div>
            <div class="bubble bubble--in">Perfecto, gracias 🙌</div>
          </div>
          <div class="laptop">
            <div class="laptop__chrome"></div>
            <div class="cal">
              <span class="cal__title">Google Calendar</span>
              <div class="cal__event">
                <b>09:00 – 09:45</b> · Cita nueva desde WhatsApp
              </div>
              <div class="cal__sync">↻ sincronizado ahora mismo</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .hero {
        background: linear-gradient(180deg, var(--c-bg) 60%, var(--c-bg-alt));
        padding-block: clamp(3.5rem, 7vw, 6rem);
      }
      .hero__inner {
        display: grid;
        grid-template-columns: 1.1fr 0.9fr;
        gap: 3rem;
        align-items: center;
      }
      h1 {
        font-size: clamp(2.2rem, 5vw, 3.6rem);
      }
      .hero__subtitle {
        font-size: 1.15rem;
        color: var(--c-ink-soft);
        max-width: 52ch;
      }
      .hero__ctas {
        display: flex;
        flex-wrap: wrap;
        gap: 0.9rem;
        margin-top: 1.6rem;
      }
      .hero__trust {
        margin-top: 1.4rem;
        font-size: 0.85rem;
        letter-spacing: 0.04em;
        color: var(--c-muted);
      }
      .hero__visual {
        position: relative;
        min-height: 380px;
      }
      .phone {
        width: 220px;
        margin-left: auto;
        background: #fff;
        border: 1px solid var(--c-line);
        border-radius: 28px;
        padding: 1rem 0.8rem;
        box-shadow: var(--shadow-lift);
        transform: rotate(2deg);
      }
      .phone__bar {
        font-weight: 700;
        font-size: 0.8rem;
        color: var(--c-forest);
        text-align: center;
        margin-bottom: 0.8rem;
      }
      .bubble {
        font-size: 0.78rem;
        border-radius: 14px;
        padding: 0.55rem 0.7rem;
        margin-bottom: 0.5rem;
        line-height: 1.4;
      }
      .bubble--in {
        background: var(--c-sand);
        border-bottom-left-radius: 4px;
        max-width: 90%;
      }
      .bubble--out {
        background: #dcefd8;
        border-bottom-right-radius: 4px;
        margin-left: auto;
        max-width: 95%;
      }
      .laptop {
        position: absolute;
        left: -8%;
        bottom: -6%;
        width: 280px;
        background: var(--c-ink);
        border-radius: 14px;
        padding: 10px;
        box-shadow: var(--shadow-lift);
        transform: rotate(-2deg);
      }
      .laptop__chrome {
        height: 10px;
        border-radius: 6px;
        background: var(--c-sand);
        margin-bottom: 8px;
      }
      .cal {
        background: #fff;
        border-radius: 8px;
        padding: 0.8rem;
        font-size: 0.75rem;
      }
      .cal__title {
        font-weight: 700;
        color: var(--c-petrol, #1f3a4d);
      }
      .cal__event {
        margin-top: 0.5rem;
        background: color-mix(in srgb, var(--c-accent) 12%, white);
        border-left: 3px solid var(--c-accent);
        padding: 0.4rem 0.5rem;
        border-radius: 4px;
      }
      .cal__sync {
        margin-top: 0.5rem;
        color: var(--c-muted);
      }
      @media (max-width: 900px) {
        .hero__inner {
          grid-template-columns: 1fr;
        }
        .hero__visual {
          min-height: 320px;
        }
      }
    `,
  ],
})
export class HeroComponent {
  readonly content = inject(ContentService);
  private readonly marketing = inject(MarketingService);

  get waLink(): string {
    return this.marketing.waLink('Hola, quiero automatizar mi WhatsApp para mi negocio.');
  }
}
