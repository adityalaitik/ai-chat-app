import { Component, Input, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Message } from '../../models/message.model';

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="messages-container" #scrollContainer>
      @for (message of messages; track $index) {
        <div class="message-wrapper" [ngClass]="{'user-wrapper': message.sender === 'user', 'ai-wrapper': message.sender === 'ai'}">
          <div class="message-bubble" [ngClass]="{'user-bubble': message.sender === 'user', 'ai-bubble': message.sender === 'ai', 'error-bubble': message.isError, 'tool-bubble': message.isToolExecution}">
            @if (message.isLoading) {
              <i>Loading...</i>
            } @else {
              <div class="message-text">{{ message.text }}</div>
              @if (message.isToolExecution && message.toolData) {
                <div class="tool-data"><small>Tool Result: {{ message.toolData.result | json }}</small></div>
              }
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .messages-container { height: 100%; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
    .message-wrapper { display: flex; width: 100%; }
    .user-wrapper { justify-content: flex-end; }
    .ai-wrapper { justify-content: flex-start; }
    .message-bubble { max-width: 75%; padding: 12px 16px; border-radius: 18px; }
    .user-bubble { background-color: #3498db; color: white; border-bottom-right-radius: 4px; }
    .ai-bubble { background-color: #ecf0f1; color: #2c3e50; border-bottom-left-radius: 4px; }
    .error-bubble { background-color: #fee2e2; color: #dc2626; border: 1px solid #fca5a5; }
    .tool-bubble { background-color: #f3f4f6; border-left: 4px solid #8b5cf6; }
    .tool-data { margin-top: 8px; font-size: 0.8rem; color: #6b7280; font-family: monospace; }
  `]
})
export class MessageListComponent implements AfterViewChecked {
  @Input() messages: Message[] = [];
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  ngAfterViewChecked() {
    try { this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight; } catch(e) {}
  }
}
