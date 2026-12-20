import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { MarketingService } from '@core/services/marketing.service';
import { RevealDirective } from '@shared/ui/reveal.directive';

/** Sección 9 · Dos planes de suscripción (mensual y anual) + instalación única. */
@Component({
  selector: 'app-pricing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss',
})
export class PricingComponent {
  readonly content = inject(ContentService);
  readonly marketing = inject(MarketingService);

  waLink(plan: string): string {
    return this.marketing.waLink(`Hola, me interesa ${plan} de Auto-Chat para mi negocio.`);
  }
}
