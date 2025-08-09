"use client"

import * as React from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import type { Message, User } from "@/lib/types"

interface ChatMessagesProps {
  messages: Message[]
  currentUser: User
  chatId: string
}

export function ChatMessages({ messages, currentUser, chatId }: ChatMessagesProps) {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, chatId])
  

  return (
    <ScrollArea className="h-full w-full" ref={scrollAreaRef}>
      <div className="p-4 space-y-4">
        {messages.map((message, index) => {
          const isCurrentUser = message.sender.id === currentUser.id
          const showAvatar = index === 0 || messages[index - 1].sender.id !== message.sender.id

          return (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-2",
                isCurrentUser ? "justify-end" : "justify-start"
              )}
            >
              {!isCurrentUser && (
                <div className="w-8 shrink-0">
                  {showAvatar && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={message.sender.avatar} alt={message.sender.name} />
                      <AvatarFallback>{message.sender.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              )}
              <div
                className={cn(
                  "max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-xl shadow-md animate-in fade-in zoom-in-95",
                  isCurrentUser
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-card text-card-foreground rounded-bl-none"
                )}
              >
                {!isCurrentUser && showAvatar && (
                    <p className="text-xs font-semibold mb-1">{message.sender.name}</p>
                )}
                <p className="text-sm">{message.text}</p>
                <p
                  className={cn(
                    "text-xs mt-1",
                    isCurrentUser ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}
                >
                  {message.timestamp}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </ScrollArea>
  )
}
