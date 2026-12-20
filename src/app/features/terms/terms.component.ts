import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketingService } from '@core/services/marketing.service';

/** Página legal · Condiciones de uso de la aplicación. */
@Component({
  selector: 'app-terms',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './terms.component.html',
  styleUrl: './terms.component.scss',
})
export class TermsComponent {
  readonly marketing = inject(MarketingService);
  readonly year = new Date().getFullYear();

  get waLink(): string {
    return this.marketing.waLink('Hola, tengo una duda sobre las condiciones de uso.');
  }
}
