import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Tarjeta reutilizable con sombra suave y fondo nude. */
@Component({
  selector: 'ui-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="ui-card" [class.ui-card--highlight]="highlight()">
      <span class="ui-card__icon" aria-hidden="true">{{ icon() }}</span>
      @if (title()) {
        <h3 class="ui-card__title">{{ title() }}</h3>
      }
      <ng-content />
    </article>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .ui-card {
        background: #fff;
        border: 1px solid var(--c-line);
        border-radius: var(--r-card);
        padding: 1.6rem;
        box-shadow: var(--shadow-soft);
        height: 100%;
        transition: transform 0.25s ease, box-shadow 0.25s ease;
      }
      .ui-card:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-lift);
      }
      .ui-card--highlight {
        border-color: var(--c-accent);
        outline: 2px solid color-mix(in srgb, var(--c-accent) 25%, transparent);
      }
      .ui-card__icon {
        font-size: 1.6rem;
      }
      .ui-card__title {
        font-family: var(--f-display);
        font-size: 1.15rem;
        margin: 0.5rem 0 0.4rem;
      }
    `,
  ],
})
export class CardComponent {
  readonly icon = input('');
  readonly title = input('');
  readonly highlight = input(false);
}
