"use client"

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
} from "@/components/ui/sidebar"
import type { Chat } from "@/lib/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageSquareText, Users } from "lucide-react"

interface ChatSidebarProps {
  chats: Chat[]
  selectedChatId: string | null
  onSelectChat: (chat: Chat) => void
}

export function ChatSidebar({
  chats,
  selectedChatId,
  onSelectChat,
}: ChatSidebarProps) {
  const directMessages = chats.filter((chat) => chat.type === 'user')
  const chatRooms = chats.filter((chat) => chat.type === 'room')

  return (
    <>
      <SidebarGroup>
        <SidebarGroupLabel className="flex items-center gap-2">
          <MessageSquareText />
          Direct Messages
        </SidebarGroupLabel>
        <SidebarMenu>
          {directMessages.map((chat) => (
            <SidebarMenuItem key={chat.id}>
              <SidebarMenuButton
                onClick={() => onSelectChat(chat)}
                isActive={selectedChatId === chat.id}
                tooltip={chat.name}
              >
                <Avatar className="h-7 w-7">
                  <AvatarImage src={chat.avatar} alt={chat.name} />
                  <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{chat.name}</span>
                {chat.unread && chat.unread > 0 ? (
                  <SidebarMenuBadge>{chat.unread}</SidebarMenuBadge>
                ) : null}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel className="flex items-center gap-2">
          <Users />
          Chat Rooms
        </SidebarGroupLabel>
        <SidebarMenu>
          {chatRooms.map((chat) => (
            <SidebarMenuItem key={chat.id}>
              <SidebarMenuButton
                onClick={() => onSelectChat(chat)}
                isActive={selectedChatId === chat.id}
                tooltip={chat.name}
              >
                <Avatar className="h-7 w-7">
                  <AvatarImage src={chat.avatar} alt={chat.name} />
                  <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{chat.name}</span>
                 {chat.unread && chat.unread > 0 ? (
                  <SidebarMenuBadge>{chat.unread}</SidebarMenuBadge>
                ) : null}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
    </>
  )
}
