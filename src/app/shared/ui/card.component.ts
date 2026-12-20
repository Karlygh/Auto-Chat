import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Tarjeta reutilizable con borde sutil, sombra suave y badge de icono. */
@Component({
  selector: 'ui-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  readonly icon = input('');
  readonly title = input('');
  readonly highlight = input(false);
}
