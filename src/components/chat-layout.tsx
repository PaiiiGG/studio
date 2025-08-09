"use client"

import * as React from "react"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ChatSidebar } from "@/components/chat-sidebar"
import { ChatMessages } from "@/components/chat-messages"
import { ChatInput } from "@/components/chat-input"
import type { Chat, Message, User } from "@/lib/types"
import { chats as initialChats, currentUser } from "@/lib/data"
import { MessageSquare, Users } from "lucide-react"

interface ChatLayoutProps {
  defaultLayout?: number[]
}

export function ChatLayout({ defaultLayout = [20, 80] }: ChatLayoutProps) {
  const [chats, setChats] = React.useState<Chat[]>(initialChats)
  const [selectedChat, setSelectedChat] = React.useState<Chat>(chats[0])

  const handleSendMessage = (text: string) => {
    if (!selectedChat) return

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: currentUser,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    const updatedChats = chats.map((chat) =>
      chat.id === selectedChat.id
        ? { ...chat, messages: [...chat.messages, newMessage] }
        : chat
    )

    setChats(updatedChats)
    const updatedSelectedChat = updatedChats.find(c => c.id === selectedChat.id)
    if (updatedSelectedChat) {
      setSelectedChat(updatedSelectedChat)
    }
  }

  return (
    <SidebarProvider defaultOpen>
      <Sidebar
        className="border-r"
        variant="sidebar"
        collapsible="icon"
      >
        <SidebarHeader className="h-16 flex items-center justify-center p-2">
          <div className="flex items-center gap-2 group-data-[collapsible=icon]:hidden">
            <MessageSquare className="text-primary size-7" />
            <h1 className="text-xl font-bold font-headline text-primary">ChitChatWave</h1>
          </div>
          <div className="hidden group-data-[collapsible=icon]:block">
            <MessageSquare className="text-primary size-7" />
          </div>
        </SidebarHeader>
        <SidebarContent className="p-0">
          <ChatSidebar
            chats={chats}
            selectedChatId={selectedChat?.id}
            onSelectChat={setSelectedChat}
          />
        </SidebarContent>
        <SidebarFooter className="p-2">
          <div className="flex items-center gap-2 p-2 rounded-md bg-secondary">
            <Avatar className="h-9 w-9">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col truncate group-data-[collapsible=icon]:hidden">
              <span className="font-semibold text-sm">{currentUser.name}</span>
              <span className="text-xs text-muted-foreground">Online</span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="max-h-screen overflow-hidden">
        {selectedChat ? (
          <div className="flex flex-col h-full">
            <header className="flex items-center justify-between p-3 border-b h-16">
              <div className="flex items-center gap-3">
                <SidebarTrigger className="md:hidden" />
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selectedChat.avatar} alt={selectedChat.name} />
                  <AvatarFallback>{selectedChat.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-lg font-semibold">{selectedChat.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {selectedChat.type === 'room' ? 'Chat Room' : 'Direct Message'}
                  </p>
                </div>
              </div>
              {selectedChat.type === 'room' && (
                <Button variant="ghost" size="icon">
                  <Users className="h-5 w-5" />
                </Button>
              )}
            </header>
            <div className="flex-1 overflow-hidden">
              <ChatMessages
                messages={selectedChat.messages}
                currentUser={currentUser}
                chatId={selectedChat.id}
              />
            </div>
            <footer className="p-4 border-t">
              <ChatInput
                onSendMessage={handleSendMessage}
                lastMessage={selectedChat.messages[selectedChat.messages.length - 1]}
              />
            </footer>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            Select a chat to start messaging
          </div>
        )}
      </SidebarInset>
    </SidebarProvider>
  )
}
