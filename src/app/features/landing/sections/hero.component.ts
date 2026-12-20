import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '@core/services/content.service';
import { MarketingService } from '@core/services/marketing.service';

/** Sección 1 · Hero principal con móvil estilo WhatsApp y sincronización. */
@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  readonly content = inject(ContentService);
  private readonly marketing = inject(MarketingService);

  get waLink(): string {
    return this.marketing.waLink('Hola, quiero automatizar mi WhatsApp para mi negocio.');
  }
}
