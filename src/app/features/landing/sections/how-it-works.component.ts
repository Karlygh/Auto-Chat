import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContentService } from '@core/services/content.service';
import { RevealDirective } from '@shared/ui/reveal.directive';

/** Sección 4 · Cómo funciona: vídeo (próximamente) + tres pilares visuales. */
@Component({
  selector: 'app-how-it-works',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.scss',
})
export class HowItWorksComponent {
  readonly content = inject(ContentService);

  readonly pillars = [
    {
      title: 'Escucha',
      text: 'Cada mensaje de WhatsApp entra en tu asistente, a cualquier hora.',
      icon: 'M12 3C7 3 3 6.6 3 11c0 2.2 1 4.2 2.7 5.6L5 21l4.3-1.6c.9.2 1.8.4 2.7.4 5 0 9-3.6 9-8s-4-8.8-9-8.8Z',
    },
    {
      title: 'Entiende y responde',
      text: 'Detecta la intención y contesta con la información real de tu negocio.',
      icon: 'M13 2 3 14h7l-1 8 10-12h-7l1-8Z',
    },
    {
      title: 'Agenda y sincroniza',
      text: 'Crea la cita en Google Calendar y la ves al instante en tu PC.',
      icon: 'M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm12 8v10H5V10h14Z',
    },
  ];
}
