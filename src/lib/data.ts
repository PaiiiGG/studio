import type { User, Chat } from '@/lib/types';

export const currentUser: User = {
  id: 'user0',
  name: 'You',
  avatar: 'https://placehold.co/40x40.png',
  online: true,
};

export const users: User[] = [
  { id: 'user1', name: 'Alice', avatar: 'https://placehold.co/40x40.png', online: true },
  { id: 'user2', name: 'Bob', avatar: 'https://placehold.co/40x40.png', online: false },
  { id: 'user3', name: 'Charlie', avatar: 'https://placehold.co/40x40.png', online: true },
  { id: 'user4', name: 'David', avatar: 'https://placehold.co/40x40.png', online: false },
];

export const chats: Chat[] = [
  {
    id: 'chat1',
    type: 'user',
    name: 'Alice',
    avatar: 'https://placehold.co/40x40.png',
    unread: 2,
    messages: [
      { id: 'msg1', sender: users[0], text: 'Hey, how are you?', timestamp: '10:00 AM' },
      { id: 'msg2', sender: currentUser, text: 'I am good, thanks! How about you?', timestamp: '10:01 AM' },
      { id: 'msg3', sender: users[0], text: 'Doing great! Working on the new project.', timestamp: '10:02 AM' },
      { id: 'msg4', sender: users[0], text: 'It\'s quite challenging but fun.', timestamp: '10:02 AM' },
    ],
  },
  {
    id: 'chat2',
    type: 'user',
    name: 'Bob',
    avatar: 'https://placehold.co/40x40.png',
    unread: 0,
    messages: [
      { id: 'msg5', sender: users[1], text: 'Can we schedule a meeting for tomorrow?', timestamp: 'Yesterday' },
      { id: 'msg6', sender: currentUser, text: 'Sure, what time works for you?', timestamp: 'Yesterday' },
    ],
  },
  {
    id: 'room1',
    type: 'room',
    name: '#general',
    avatar: 'https://placehold.co/40x40.png',
    unread: 5,
    messages: [
      { id: 'msg7', sender: users[2], text: 'Hello everyone! Welcome to the general channel.', timestamp: '9:00 AM' },
      { id: 'msg8', sender: users[3], text: 'Hi Charlie! Glad to be here.', timestamp: '9:01 AM' },
      { id: 'msg9', sender: users[0], text: 'Morning folks!', timestamp: '9:05 AM' },
      { id: 'msg10', sender: currentUser, text: 'Hey team, I have an update on the Q3 report.', timestamp: '9:10 AM' },
      { id: 'msg11', sender: users[2], text: 'Go ahead, we are listening.', timestamp: '9:11 AM' },
      { id: 'msg12', sender: currentUser, text: 'The initial draft is ready for review.', timestamp: '9:12 AM' },
      { id: 'msg13', sender: users[3], text: 'Great! I will take a look this afternoon.', timestamp: '9:15 AM' },
    ],
  },
  {
    id: 'room2',
    type: 'room',
    name: '#design-critique',
    avatar: 'https://placehold.co/40x40.png',
    unread: 0,
    messages: [
      { id: 'msg14', sender: users[0], text: 'Hey design team, I\'ve pushed the new mockups to Figma.', timestamp: 'Monday' },
      { id: 'msg15', sender: currentUser, text: 'Awesome, I\'ll check them out. Thanks Alice!', timestamp: 'Monday' },
    ],
  },
];
