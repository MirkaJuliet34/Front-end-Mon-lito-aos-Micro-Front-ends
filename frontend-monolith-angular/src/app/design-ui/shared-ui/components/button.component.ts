import { Component, Input } from '@angular/core';
import { DesignTokens } from '../tokens/colors';

/**
 * @description Componente de Botão Compartilhado
 * Utiliza diretamente os tokens de design definidos no monólito.
 */
@Component({
  selector: 'app-shared-button',
  standalone: true,
  template: `
    <button [style.background-color]="color" [style.padding]="padding">
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    button {
      border: none;
      border-radius: 4px;
      color: white;
      cursor: pointer;
      font-weight: bold;
      transition: opacity 0.2s;
    }
    button:hover {
      opacity: 0.8;
    }
  `]
})
export class SharedButtonComponent {
  @Input() color: string = DesignTokens.colors.primary;
  @Input() padding: string = DesignTokens.spacing.medium;
}
