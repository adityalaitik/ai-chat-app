import { Component, inject, signal } from '@angular/core';
import { MessageListComponent } from '../message-list/message-list.component';
import { InputBoxComponent } from '../input-box/input-box.component';
import { AiService } from '../../services/ai.service';
import { Message } from '../../models/message.model';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [MessageListComponent, InputBoxComponent],
  template: `
    <div class="chat-container">
      <div class="chat-header"><h2>AI Assistant</h2></div>
      <app-message-list class="message-list-area" [messages]="messages()"></app-message-list>
      <app-input-box class="input-area" (sendMessage)="handleSendMessage($event)"></app-input-box>
    </div>
  `,
  styles: [`
    .chat-container { display: flex; flex-direction: column; height: 100vh; max-width: 800px; margin: 0 auto; background-color: #fff; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); }
    .chat-header { padding: 16px 20px; background-color: #2c3e50; color: white; font-size: 1.2rem; border-bottom: 1px solid #e1e8ed; }
    .message-list-area { flex: 1; overflow-y: hidden; }
    .input-area { border-top: 1px solid #e1e8ed; padding: 16px; background-color: #f8f9fa; }
  `]
})
export class ChatComponent {
  private aiService = inject(AiService);
  messages = signal<Message[]>([]);

  handleSendMessage(text: string) {
    if (!text.trim()) return;
    this.messages.update(msgs => [...msgs, { text, sender: 'user' }]);
    this.messages.update(msgs => [...msgs, { text: '', sender: 'ai', isLoading: true }]);

    this.aiService.sendMessage(text).subscribe({
      next: (response) => {
        let aiText = response.response || '';
        let toolData: any = undefined;
        let isToolExecution = response.toolExecution || !!response.toolResult;
        
        if (isToolExecution) {
            toolData = { name: response.toolResult?.name || 'Unknown Tool', result: response.toolResult };
            if (!aiText) aiText = `Tool: ${toolData.name} -> Result: ${JSON.stringify(toolData.result)}`;
        }

        const aiMessage: Message = { text: aiText, sender: 'ai', isToolExecution, toolData, isLoading: false };
        this.messages.update(msgs => {
          const newMsgs = [...msgs];
          newMsgs[newMsgs.length - 1] = aiMessage;
          return newMsgs;
        });
      },
      error: () => {
        this.messages.update(msgs => {
          const newMsgs = [...msgs];
          newMsgs[newMsgs.length - 1] = { text: 'API Error.', sender: 'ai', isError: true, isLoading: false };
          return newMsgs;
        });
      }
    });
  }
}
