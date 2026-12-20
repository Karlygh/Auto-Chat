import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { CardComponent } from '@shared/ui/card.component';

/** Sección 10 · Confianza y prueba social (testimonios de demostración). */
@Component({
  selector: 'app-social-proof',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardComponent],
  template: `
    <section id="confianza" class="section">
      <div class="container">
        <span class="eyebrow">Confianza</span>
        <h2 class="section-title">Resultados que un negocio puede notar desde la primera semana.</h2>

        <div class="stats reveal appReveal">
          @for (s of content.stats; track s.label) {
            <div class="stat">
              <b>{{ s.value }}</b>
              <span>{{ s.label }}</span>
            </div>
          }
        </div>
        <p class="fineprint">*Datos orientativos de escenarios de demostración; se actualizarán con clientes reales.</p>

        <div class="grid grid--3 quotes">
          @for (t of content.testimonials; track t.author) {
            <ui-card icon="“">
              <blockquote>{{ t.quote }}</blockquote>
              <footer><b>{{ t.author }}</b> · {{ t.business }}</footer>
            </ui-card>
          }
        </div>

        <div class="logos" aria-label="Sector habituales del servicio">
          <span>Clínicas</span><span>Estética</span><span>Asesorías</span>
          <span>Gimnasios</span><span>Talleres</span><span>Despachos</span>
        </div>

        <ul class="trust">
          <li>🔒 Privacidad y datos mínimos, alojados de forma segura.</li>
          <li>🤝 Soporte humano durante toda la suscripción.</li>
          <li>🎛️ El negocio aprueba, corrige y mantiene siempre el control.</li>
        </ul>
      </div>
    </section>
  `,
  styles: [
    `
      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
        gap: 1rem;
        margin: 2rem 0 0.4rem;
      }
      .stat {
        background: var(--c-bg-alt);
        border-radius: var(--r-card);
        padding: 1.4rem;
        text-align: center;
      }
      .stat b {
        display: block;
        font-family: var(--f-display);
        font-size: 2rem;
        color: var(--c-accent);
      }
      .stat span {
        font-size: 0.85rem;
        color: var(--c-muted);
      }
      .fineprint {
        font-size: 0.75rem;
        color: var(--c-muted);
      }
      .quotes {
        margin-top: 2rem;
      }
      blockquote {
        margin: 0 0 0.8rem;
        font-style: italic;
        color: var(--c-ink-soft);
      }
      footer {
        font-size: 0.85rem;
        color: var(--c-muted);
      }
      .logos {
        display: flex;
        flex-wrap: wrap;
        gap: 0.6rem 1.6rem;
        justify-content: center;
        margin: 2.6rem 0;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: var(--c-muted);
        text-transform: uppercase;
        font-size: 0.8rem;
      }
      .trust {
        list-style: none;
        padding: 0;
        margin: 0 auto;
        max-width: 640px;
        display: grid;
        gap: 0.6rem;
      }
    `,
  ],
})
export class SocialProofComponent {
  readonly content = inject(ContentService);
}
