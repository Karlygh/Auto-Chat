import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { FaqItem } from '@core/models/content.models';

/** Sección 11 · FAQ acordeón accesible. */
@Component({
  selector: 'app-faq',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class FaqComponent {
  readonly content = inject(ContentService);
  private readonly open = signal<FaqItem | null>(null);

  isOpen(item: FaqItem): boolean {
    return this.open() === item;
  }

  toggle(item: FaqItem, event: Event): void {
    event.preventDefault();
    this.open.set(this.isOpen(item) ? null : item);
  }
}
