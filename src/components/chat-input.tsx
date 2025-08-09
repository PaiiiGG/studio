"use client"

import * as React from "react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Send, Sparkles, Wand2, Loader2 } from "lucide-react"
import { enhanceMessage } from "@/ai/flows/enhance-message"
import { suggestReplies } from "@/ai/flows/suggest-replies"
import type { Message } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

interface ChatInputProps {
  onSendMessage: (text: string) => void
  lastMessage?: Message
}

export function ChatInput({ onSendMessage, lastMessage }: ChatInputProps) {
  const [text, setText] = React.useState("")
  const [suggestedReplies, setSuggestedReplies] = React.useState<string[]>([])
  const [isSuggesting, setIsSuggesting] = React.useState(false)
  const [isEnhancing, setIsEnhancing] = React.useState(false)
  const { toast } = useToast()

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (text.trim()) {
      onSendMessage(text)
      setText("")
      setSuggestedReplies([])
    }
  }

  const handleSuggestReplies = async () => {
    if (!lastMessage || lastMessage.sender.id === 'user0') {
        toast({
            title: "No message to reply to",
            description: "Suggestions can only be generated for incoming messages.",
            variant: "destructive",
        })
        return
    }
    setIsSuggesting(true)
    setSuggestedReplies([])
    try {
      const result = await suggestReplies({ message: lastMessage.text })
      setSuggestedReplies(result.replies)
    } catch (error) {
      console.error("Error suggesting replies:", error)
      toast({
        title: "Error",
        description: "Could not generate suggestions.",
        variant: "destructive",
      })
    } finally {
      setIsSuggesting(false)
    }
  }

  const handleEnhanceMessage = async () => {
    if (!text.trim()) return
    setIsEnhancing(true)
    try {
      const result = await enhanceMessage({ message: text })
      setText(result.enhancedMessage)
    } catch (error) {
      console.error("Error enhancing message:", error)
       toast({
        title: "Error",
        description: "Could not enhance message.",
        variant: "destructive",
      })
    } finally {
      setIsEnhancing(false)
    }
  }

  return (
    <TooltipProvider>
      <div className="space-y-2">
        {suggestedReplies.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {suggestedReplies.map((reply, i) => (
              <Button
                key={i}
                variant="outline"
                size="sm"
                onClick={() => {
                  onSendMessage(reply);
                  setSuggestedReplies([]);
                }}
                className="bg-accent/20 border-accent/50 hover:bg-accent/40"
              >
                {reply}
              </Button>
            ))}
          </div>
        )}
        <form onSubmit={handleSend} className="flex items-start gap-2">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 resize-none"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSend(e)
              }
            }}
            rows={1}
          />
          <div className="flex flex-col gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button type="button" size="icon" variant="ghost" onClick={handleEnhanceMessage} disabled={isEnhancing || !text.trim()}>
                  {isEnhancing ? <Loader2 className="animate-spin" /> : <Wand2 />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>Enhance Message</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button type="button" size="icon" variant="ghost" onClick={handleSuggestReplies} disabled={isSuggesting}>
                   {isSuggesting ? <Loader2 className="animate-spin" /> : <Sparkles />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>Suggest Replies</TooltipContent>
            </Tooltip>
          </div>
          <Button type="submit" size="icon" disabled={!text.trim()}>
            <Send />
          </Button>
        </form>
      </div>
    </TooltipProvider>
  )
}
