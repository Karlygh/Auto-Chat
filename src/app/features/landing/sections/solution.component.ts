import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { CardComponent } from '@shared/ui/card.component';

/** Sección 3 · La solución presentada como asistente virtual. */
@Component({
  selector: 'app-solution',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardComponent],
  template: `
    <section id="solucion" class="section">
      <div class="container">
        <span class="eyebrow">{{ content.solution.eyebrow }}</span>
        <h2 class="section-title">{{ content.solution.title }}</h2>
        <div class="grid grid--3 solution__grid">
          @for (point of content.solution.points; track point; let i = $index) {
            <ui-card [icon]="icons[i]">
              <p>{{ point }}</p>
            </ui-card>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .solution__grid {
        margin-top: 2.2rem;
      }
    `,
  ],
})
export class SolutionComponent {
  readonly content = inject(ContentService);
  readonly icons = ['💬', '🌙', '📝', '📅', '🔄', '✅'];
}
