import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { RevealDirective } from '@shared/ui/reveal.directive';

/** Sección 3 · La solución como banda oscura de alto impacto con tarjetas glass. */
@Component({
  selector: 'app-solution',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './solution.component.html',
  styleUrl: './solution.component.scss',
})
export class SolutionComponent {
  readonly content = inject(ContentService);
}
