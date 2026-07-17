"use client";

import type { Message, MessageStatus } from "@/types/editor";
import { useRef } from "react";
import { useEditorStore } from "@/store/editor-store";
import { GripVertical, ImagePlus, Plus, Smile, Trash2 } from "lucide-react";

import { Button } from "@turbo/ui/button";
import { Input } from "@turbo/ui/input";
import { Label } from "@turbo/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@turbo/ui/select";
import { Textarea } from "@turbo/ui/textarea";

const QUICK_EMOJIS = ["👍", "❤️", "😂", "😮", "😢", "🙏", "🎉", "🔥"];

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

function MessageCard({
  message,
  index,
  total,
}: {
  message: Message;
  index: number;
  total: number;
}) {
  const participants = useEditorStore((s) => s.participants);
  const updateMessage = useEditorStore((s) => s.updateMessage);
  const deleteMessage = useEditorStore((s) => s.deleteMessage);
  const reorderMessages = useEditorStore((s) => s.reorderMessages);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleReaction = (emoji: string) => {
    const existing = message.reactions.find((r) => r.emoji === emoji);
    if (existing) {
      updateMessage(message.id, {
        reactions: message.reactions.filter((r) => r.emoji !== emoji),
      });
    } else {
      updateMessage(message.id, {
        reactions: [
          ...message.reactions,
          { id: `${message.id}-${emoji}`, emoji, count: 1 },
        ],
      });
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    updateMessage(message.id, { imageUrl: dataUrl, type: "image" });
    e.target.value = "";
  };

  return (
    <div className="flex flex-col gap-2 rounded-lg border p-3">
      <div className="flex items-center gap-2">
        <div className="flex flex-col">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => reorderMessages(index, index - 1)}
            className="text-muted-foreground hover:text-foreground disabled:opacity-30"
            aria-label="Move up"
          >
            <GripVertical className="size-3.5 rotate-90" />
          </button>
        </div>
        <Select
          value={message.senderId}
          onValueChange={(value) =>
            updateMessage(message.id, { senderId: value })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {participants.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
                {p.isCurrentUser ? " (You)" : ""}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => deleteMessage(message.id)}
          aria-label="Delete message"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>

      <Textarea
        value={message.text}
        onChange={(e) => updateMessage(message.id, { text: e.target.value })}
        placeholder="Message text"
        rows={2}
      />

      {message.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={message.imageUrl}
          alt="attachment preview"
          className="h-24 w-full rounded-md object-cover"
        />
      )}

      <div className="grid grid-cols-2 gap-2">
        <Input
          type="text"
          value={message.timestamp}
          onChange={(e) =>
            updateMessage(message.id, { timestamp: e.target.value })
          }
          placeholder="9:41 AM"
        />
        <Select
          value={message.status}
          onValueChange={(value) =>
            updateMessage(message.id, { status: value as MessageStatus })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sent">Sent</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="read">Read</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <Smile className="text-muted-foreground size-4" />
        {QUICK_EMOJIS.map((emoji) => {
          const active = message.reactions.some((r) => r.emoji === emoji);
          return (
            <button
              key={emoji}
              type="button"
              onClick={() => toggleReaction(emoji)}
              className={`rounded-full border px-1.5 py-0.5 text-sm transition-colors ${
                active
                  ? "border-primary bg-primary/10"
                  : "hover:bg-muted border-transparent"
              }`}
            >
              {emoji}
            </button>
          );
        })}
        <div className="ml-auto">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Attach image"
          >
            <ImagePlus className="size-4" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </div>
      </div>

      <div className="text-muted-foreground text-right text-[10px]">
        {index + 1} / {total}
      </div>
    </div>
  );
}

export function MessagesSection() {
  const messages = useEditorStore((s) => s.messages);
  const addMessage = useEditorStore((s) => s.addMessage);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <Label className="text-muted-foreground text-xs font-medium uppercase">
          Messages
        </Label>
        <Button
          size="sm"
          variant="outline"
          className="gap-1"
          onClick={() => addMessage()}
        >
          <Plus className="size-3.5" />
          Add
        </Button>
      </div>

      {messages.length === 0 ? (
        <div className="text-muted-foreground rounded-lg border border-dashed p-6 text-center text-sm">
          No messages yet. Add one to get started.
        </div>
      ) : (
        messages.map((message, index) => (
          <MessageCard
            key={message.id}
            message={message}
            index={index}
            total={messages.length}
          />
        ))
      )}
    </div>
  );
}
