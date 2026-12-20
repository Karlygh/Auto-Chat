import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { CardComponent } from '@shared/ui/card.component';
import { RevealDirective } from '@shared/ui/reveal.directive';

/** Sección 10 · Confianza y prueba social (testimonios de demostración). */
@Component({
  selector: 'app-social-proof',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardComponent, RevealDirective],
  templateUrl: './social-proof.component.html',
  styleUrl: './social-proof.component.scss',
})
export class SocialProofComponent {
  readonly content = inject(ContentService);
}
