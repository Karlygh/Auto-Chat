import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { RevealDirective } from '@shared/ui/reveal.directive';

/** Sección 2 · Flujos visuales simulados: cómo actúa la IA con dos ejemplos. */
@Component({
  selector: 'app-flow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './flow.component.html',
  styleUrl: './flow.component.scss',
})
export class FlowComponent {
  readonly content = inject(ContentService);
}
