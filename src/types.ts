export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface DisplayMessage {
  role: 'user' | 'ai';
  content: string;
  sources?: { title: string; uri: string }[];
  imageGeneratedUrl?: string;
  attachment?: {
    name: string;
    type: string;
    size: number;
    url?: string;
  };
}

export interface ChatSession {
  id: string;
  title: string;
  messages: DisplayMessage[];
  history: Message[];
  userId: string;
  userName: string;
  createdAt: number;
  updatedAt: number;
  isArchived?: boolean;
  userEmail?: string;
}

export interface UserFile {
  name: string;
  size: number;
  type: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  name: string;
  email: string;
  password?: string;
  plan: 'free' | 'pro' | 'premium';
  isAdmin: boolean;
  files: UserFile[];
  joinedAt: number;
}
