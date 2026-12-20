import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MarketingService } from '@core/services/marketing.service';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly marketing = inject(MarketingService);

  get waLink(): string {
    return this.marketing.waLink('Hola, quiero automatizar el WhatsApp de mi negocio.');
  }
}
