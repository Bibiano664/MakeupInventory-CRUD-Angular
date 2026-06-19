import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  templateUrl: './confirm-dialog.html'
})
export class ConfirmDialog {
  @Input() title = 'Confirmar acción';
  @Input() message = '¿Deseas continuar?';
  @Input() visible = false;
  @Output() confirm = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
}
