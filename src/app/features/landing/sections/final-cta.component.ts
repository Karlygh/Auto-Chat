import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '@core/services/content.service';
import { MarketingService } from '@core/services/marketing.service';

/** Sección 12 · Llamada final a la acción. */
@Component({
  selector: 'app-final-cta',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './final-cta.component.html',
  styleUrl: './final-cta.component.scss',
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
