"use client";

import type { Participant, StatusState } from "@/types/editor";
import { useRef } from "react";
import { AvatarPlaceholder } from "@/components/mockups/shared/avatar-placeholder";
import { useEditorStore } from "@/store/editor-store";
import { Plus, Trash2, User } from "lucide-react";

import { Button } from "@turbo/ui/button";
import { Checkbox } from "@turbo/ui/checkbox";
import { Input } from "@turbo/ui/input";
import { Label } from "@turbo/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@turbo/ui/select";
import { Separator } from "@turbo/ui/separator";

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

function ParticipantCard({ participant }: { participant: Participant }) {
  const updateParticipant = useEditorStore((s) => s.updateParticipant);
  const deleteParticipant = useEditorStore((s) => s.deleteParticipant);
  const participantsCount = useEditorStore((s) => s.participants.length);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    updateParticipant(participant.id, { avatarUrl: dataUrl });
    e.target.value = "";
  };

  return (
    <div className="flex flex-col gap-3 rounded-lg border p-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="relative shrink-0"
          aria-label="Upload avatar"
        >
          <AvatarPlaceholder
            name={participant.name}
            avatarUrl={participant.avatarUrl}
            size={40}
          />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleAvatarChange}
        />
        <Input
          value={participant.name}
          onChange={(e) =>
            updateParticipant(participant.id, { name: e.target.value })
          }
          className="flex-1"
        />
        <Button
          variant="ghost"
          size="icon"
          disabled={participantsCount <= 1}
          onClick={() => deleteParticipant(participant.id)}
          aria-label="Remove participant"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Select
          value={participant.statusState}
          onValueChange={(value) =>
            updateParticipant(participant.id, {
              statusState: value as StatusState,
            })
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="online">Online</SelectItem>
            <SelectItem value="offline">Offline</SelectItem>
            <SelectItem value="typing">Typing…</SelectItem>
            <SelectItem value="last-seen">Last seen</SelectItem>
          </SelectContent>
        </Select>
        <Input
          placeholder="Status text"
          value={participant.statusText ?? ""}
          onChange={(e) =>
            updateParticipant(participant.id, { statusText: e.target.value })
          }
        />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <Checkbox
          checked={participant.isCurrentUser}
          onCheckedChange={(checked) =>
            updateParticipant(participant.id, {
              isCurrentUser: checked === true,
            })
          }
        />
        Set as current user (this device's owner)
      </label>
    </div>
  );
}

export function PeopleSection() {
  const participants = useEditorStore((s) => s.participants);
  const addParticipant = useEditorStore((s) => s.addParticipant);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <Label className="text-muted-foreground text-xs font-medium uppercase">
          Participants
        </Label>
        <Button
          size="sm"
          variant="outline"
          className="gap-1"
          onClick={() => addParticipant()}
        >
          <Plus className="size-3.5" />
          Add
        </Button>
      </div>

      {participants.length === 0 ? (
        <div className="text-muted-foreground flex flex-col items-center gap-2 rounded-lg border border-dashed p-6 text-center text-sm">
          <User className="size-6" />
          No participants yet
        </div>
      ) : (
        <>
          {participants.map((participant) => (
            <ParticipantCard key={participant.id} participant={participant} />
          ))}
        </>
      )}
      <Separator />
    </div>
  );
}
