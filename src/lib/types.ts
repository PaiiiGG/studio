export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
};

export type Message = {
  id: string;
  sender: User;
  text: string;
  timestamp: string;
};

export type Chat = {
  id: string;
  type: 'user' | 'room';
  name: string;
  avatar: string;
  messages: Message[];
  unread?: number;
};
