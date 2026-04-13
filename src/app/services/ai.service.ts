import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AiResponse {
  response?: string;
  toolResult?: any;
  toolExecution?: boolean;
}

@Injectable({ providedIn: 'root' })
export class AiService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8082/ai/chat';

  sendMessage(message: string): Observable<AiResponse> {
    return this.http.post<AiResponse>(this.apiUrl, { message });
  }
}
