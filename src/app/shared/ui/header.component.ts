import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MarketingService } from '@core/services/marketing.service';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="header">
      <div class="container header__inner">
        <a class="logo" href="#inicio">{{ marketing.brand }}</a>
        <nav class="nav" aria-label="Secciones principales">
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#planes">Planes</a>
          <a href="#faq">Preguntas</a>
        </nav>
        <a class="btn btn--primary header__cta" [href]="waLink" rel="noopener">
          Hablar por WhatsApp
        </a>
      </div>
    </header>
  `,
  styles: [
    `
      .header {
        position: sticky;
        top: 0;
        z-index: 50;
        background: color-mix(in srgb, var(--c-bg) 88%, transparent);
        backdrop-filter: blur(10px);
        border-bottom: 1px solid var(--c-line);
      }
      .header__inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding-block: 0.9rem;
      }
      .logo {
        font-family: var(--f-display);
        font-weight: 700;
        font-size: 1.2rem;
        text-decoration: none;
        letter-spacing: 0.04em;
      }
      .nav {
        display: flex;
        gap: 1.4rem;
      }
      .nav a {
        text-decoration: none;
        font-weight: 500;
        color: var(--c-ink-soft);
      }
      .nav a:hover {
        color: var(--c-accent);
      }
      .header__cta {
        padding: 0.6rem 1.2rem;
        font-size: 0.9rem;
      }
      @media (max-width: 720px) {
        .nav {
          display: none;
        }
      }
    `,
  ],
})
export class HeaderComponent {
  readonly marketing = inject(MarketingService);

  get waLink(): string {
    return this.marketing.waLink('Hola, quiero automatizar el WhatsApp de mi negocio.');
  }
}
