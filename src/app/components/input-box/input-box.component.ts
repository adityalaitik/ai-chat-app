import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-box',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="input-container">
      <input [(ngModel)]="text" (keydown.enter)="onSend()" placeholder="Type a message..." class="message-input" />
      <button (click)="onSend()" [disabled]="!text.trim()">Send</button>
    </div>
  `,
  styles: [`
    .input-container { display: flex; gap: 12px; }
    .message-input { flex: 1; padding: 10px; border-radius: 20px; border: 1px solid #ddd; }
    button { padding: 10px 20px; border-radius: 20px; border: none; background: #3498db; color: white; cursor: pointer; }
    button:disabled { background: #ccc; }
  `]
})
export class InputBoxComponent {
  @Output() sendMessage = new EventEmitter<string>();
  text: string = '';
  onSend() {
    if (this.text.trim()) { this.sendMessage.emit(this.text); this.text = ''; }
  }
}
