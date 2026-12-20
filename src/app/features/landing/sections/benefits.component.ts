import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { CardComponent } from '@shared/ui/card.component';
import { RevealDirective } from '@shared/ui/reveal.directive';

/** Secciones 6 y 7 · Beneficios comerciales expandibles + funcionalidades. */
@Component({
  selector: 'app-benefits',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardComponent, RevealDirective],
  templateUrl: './benefits.component.html',
  styleUrl: './benefits.component.scss',
})
export class BenefitsComponent {
  readonly content = inject(ContentService);
  private readonly open = signal<string | null>(null);

  isOpen(title: string): boolean {
    return this.open() === title;
  }

  toggle(title: string): void {
    this.open.set(this.isOpen(title) ? null : title);
  }
}
