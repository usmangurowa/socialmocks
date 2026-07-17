"use client";

import type { Platform } from "@/types/editor";
import { useEditorStore } from "@/store/editor-store";
import { Camera, MessageCircle, MessagesSquare, Users } from "lucide-react";

import { Label } from "@turbo/ui/label";
import { RadioGroup, RadioGroupItem } from "@turbo/ui/radio-group";

const PLATFORMS: { value: Platform; label: string; icon: React.ReactNode }[] = [
  {
    value: "whatsapp",
    label: "WhatsApp",
    icon: <MessageCircle className="size-4" />,
  },
  {
    value: "imessage",
    label: "iMessage",
    icon: <MessagesSquare className="size-4" />,
  },
  {
    value: "instagram",
    label: "Instagram",
    icon: <Camera className="size-4" />,
  },
];

export function AppSection() {
  const platform = useEditorStore((s) => s.platform);
  const chatType = useEditorStore((s) => s.chatType);
  const setPlatform = useEditorStore((s) => s.setPlatform);
  const setChatType = useEditorStore((s) => s.setChatType);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Label className="text-muted-foreground text-xs font-medium uppercase">
          App
        </Label>
        <RadioGroup
          value={platform}
          onValueChange={(value) => setPlatform(value as Platform)}
          className="grid grid-cols-1 gap-2"
        >
          {PLATFORMS.map((option) => (
            <label
              key={option.value}
              htmlFor={`platform-${option.value}`}
              className="has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5 flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors"
            >
              <RadioGroupItem
                id={`platform-${option.value}`}
                value={option.value}
              />
              {option.icon}
              <span className="text-sm font-medium">{option.label}</span>
            </label>
          ))}
        </RadioGroup>
      </div>

      <div className="flex flex-col gap-3">
        <Label className="text-muted-foreground text-xs font-medium uppercase">
          Chat Type
        </Label>
        <RadioGroup
          value={chatType}
          onValueChange={(value) => setChatType(value as "direct" | "group")}
          className="grid grid-cols-2 gap-2"
        >
          <label
            htmlFor="chat-direct"
            className="has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5 flex cursor-pointer items-center gap-2 rounded-lg border p-3 transition-colors"
          >
            <RadioGroupItem id="chat-direct" value="direct" />
            <MessageCircle className="size-4" />
            <span className="text-sm font-medium">Direct</span>
          </label>
          <label
            htmlFor="chat-group"
            className="has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5 flex cursor-pointer items-center gap-2 rounded-lg border p-3 transition-colors"
          >
            <RadioGroupItem id="chat-group" value="group" />
            <Users className="size-4" />
            <span className="text-sm font-medium">Group</span>
          </label>
        </RadioGroup>
      </div>
    </div>
  );
}
