import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { MarketingService } from '@core/services/marketing.service';

/** Sección 12 · Llamada final a la acción. */
@Component({
  selector: 'app-final-cta',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="demo-final" class="section final">
      <div class="container final__inner">
        <h2>{{ content.finalCta.title }}</h2>
        <p>{{ content.finalCta.text }}</p>
        <div class="final__ctas">
          <a class="btn btn--light" [href]="waLink" (click)="requestDemo()">
            {{ content.finalCta.primary }}
          </a>
          <a class="btn btn--ghost btn--ghost-light" [href]="waLink" rel="noopener">
            {{ content.finalCta.secondary }}
          </a>
        </div>
        <p class="final__note">Auditoría gratuita de tu WhatsApp · Sin compromiso</p>
      </div>
    </section>

    <footer class="footer">
      <div class="container footer__inner">
        <span>© {{ year }} {{ marketing.brand }} — Tu WhatsApp atiende, agenda y vende por ti.</span>
        <nav>
          <a href="#planes">Planes</a>
          <a href="#faq">FAQ</a>
          <a [href]="waLink">Contacto</a>
        </nav>
      </div>
    </footer>
  `,
  styles: [
    `
      .final {
        background: linear-gradient(135deg, var(--c-accent), #8f3f1f);
        color: #fff;
        text-align: center;
      }
      .final h2 {
        color: #fff;
        font-size: clamp(1.8rem, 4vw, 2.8rem);
        max-width: 24ch;
        margin-inline: auto;
      }
      .final p {
        opacity: 0.92;
      }
      .final__ctas {
        display: flex;
        gap: 0.9rem;
        justify-content: center;
        flex-wrap: wrap;
        margin-top: 1.6rem;
      }
      .btn--ghost-light {
        border-color: rgba(255, 255, 255, 0.8);
        color: #fff;
      }
      .btn--ghost-light:hover {
        background: #fff;
        color: var(--c-accent);
      }
      .final__note {
        margin-top: 1.4rem;
        font-size: 0.85rem;
        opacity: 0.85;
      }
      .footer {
        background: var(--c-ink);
        color: color-mix(in srgb, var(--c-bg) 75%, transparent);
        font-size: 0.85rem;
      }
      .footer__inner {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
        padding-block: 1.4rem;
      }
      nav {
        display: flex;
        gap: 1.2rem;
      }
      a {
        color: inherit;
      }
    `,
  ],
})
export class FinalCtaComponent {
  readonly content = inject(ContentService);
  readonly marketing = inject(MarketingService);
  readonly year = new Date().getFullYear();

  get waLink(): string {
    return this.marketing.waLink('Hola, quiero solicitar una demo gratuita.');
  }

  requestDemo(): void {
    this.marketing.requestDemo('final-cta');
  }
}
