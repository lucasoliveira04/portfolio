import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ICONS, IconName } from './icons';

/**
 * Ícone em SVG inline. Herda a cor (currentColor) e o tamanho (1em) do texto,
 * então classes como `text-lg` ou `text-blue-600` no <app-icon> funcionam como antes.
 */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class.app-icon--square]': 'square()',
  },
  template: `
    <svg [attr.viewBox]="icon().viewBox" fill="currentColor" focusable="false">
      @for (d of icon().paths; track $index) {
        <path [attr.d]="d" />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
      width: 1.25em;
      height: 1em;
      line-height: 1;
      vertical-align: -0.125em;
    }
    :host(.app-icon--square) {
      width: 1em;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();

  protected readonly icon = computed(() => ICONS[this.name()]);
  /** Ícones do devicon são quadrados; os do Font Awesome ocupam 1.25em. */
  protected readonly square = computed(() => this.icon().viewBox === '0 0 128 128');
}
