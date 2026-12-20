import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { CardComponent } from '@shared/ui/card.component';

/** Sección 8 · Casos de uso por sector, cada uno con un beneficio concreto. */
@Component({
  selector: 'app-use-cases',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardComponent],
  templateUrl: './use-cases.component.html',
  styleUrl: './use-cases.component.scss',
})
export class UseCasesComponent {
  readonly content = inject(ContentService);
}
