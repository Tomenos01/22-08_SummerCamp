import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type"
      [disabled]="disabled"
      [ngClass]="'btn btn-' + (variant || 'primary') + (block ? ' w-100' : '')"
      [class.loading]="loading"
      (click)="onClick($event)"
    >
      <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
      <ng-content></ng-content>
    </button>
  `,
  styles: [`.loading { pointer-events: none; opacity: 0.7; }`]
})
export class ButtonComponent {
  @Input() type: 'button' | 'submit' = 'button';
  @Input() variant: string = 'primary';
  @Input() block = false;
  @Input() disabled = false;
  @Input() loading = false;
  @Input() onClick: (event: Event) => void = () => {};
}
