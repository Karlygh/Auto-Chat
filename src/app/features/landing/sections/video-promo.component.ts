import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '@shared/ui/reveal.directive';

/** Sección tras la demo en vivo: vídeo "Auto-Chat te da tiempo y dinero". */
@Component({
  selector: 'app-video-promo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './video-promo.component.html',
  styleUrl: './video-promo.component.scss',
})
export class VideoPromoComponent {}