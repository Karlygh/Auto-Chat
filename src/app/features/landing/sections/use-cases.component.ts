import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { CardComponent } from '@shared/ui/card.component';

/** Sección 8 · Casos de uso por sector, cada uno con un beneficio concreto. */
@Component({
  selector: 'app-use-cases',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardComponent],
  template: `
    <section id="sectores" class="section">
      <div class="container">
        <span class="eyebrow">Para tu negocio</span>
        <h2 class="section-title">Si vives de citas, esto trabaja para ti.</h2>
        <div class="grid grid--4">
          @for (uc of content.useCases; track uc.sector) {
            <ui-card [icon]="uc.icon" [title]="uc.sector">
              <p class="muted">{{ uc.benefit }}</p>
            </ui-card>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .muted {
        color: var(--c-muted);
        font-size: 0.9rem;
        margin: 0;
      }
    `,
  ],
})
export class UseCasesComponent {
  readonly content = inject(ContentService);
}
