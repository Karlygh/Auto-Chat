import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { AssistantService } from '@core/services/assistant.service';
import { ContentService } from '@core/services/content.service';
import { RevealDirective } from '@shared/ui/reveal.directive';

/** Sección 5 · Demo visual: móvil (WhatsApp) + portátil (Google Calendar). */
@Component({
  selector: 'app-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.scss',
})
export class DemoComponent implements OnDestroy {
  readonly assistant = inject(AssistantService);
  readonly content = inject(ContentService);

  play(): void {
    this.assistant.play();
  }

  showAll(): void {
    this.assistant.showAll();
  }

  ngOnDestroy(): void {
    this.assistant.reset();
  }
}
