export interface Message {
  text: string;
  sender: 'user' | 'ai';
  isToolExecution?: boolean;
  toolData?: {
    name?: string;
    result?: any;
  };
  isLoading?: boolean;
  isError?: boolean;
}
