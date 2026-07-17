import type { ChatType, Participant, Platform } from "@/types/editor";

import { AvatarPlaceholder } from "./avatar-placeholder";

interface ChatHeaderProps {
  platform: Platform;
  chatType: ChatType;
  participants: Participant[];
  backgroundColor: string;
  textColor: string;
  subtitleColor?: string;
  leadingIcon?: React.ReactNode;
  trailingIcons?: React.ReactNode;
}

/**
 * Generic chat header layout shared across platforms - shows the contact
 * avatar, name, and a status subtitle (online / typing / last seen).
 */
export function ChatHeader({
  chatType,
  participants,
  backgroundColor,
  textColor,
  subtitleColor,
  leadingIcon,
  trailingIcons,
}: ChatHeaderProps) {
  const other = participants.find((p) => !p.isCurrentUser);
  const title =
    chatType === "group"
      ? participants
          .filter((p) => !p.isCurrentUser)
          .map((p) => p.name)
          .join(", ") || "Group Chat"
      : (other?.name ?? "Contact");

  const subtitle =
    chatType === "group"
      ? `${participants.length} people`
      : (other?.statusText ??
        (other?.statusState === "online" ? "online" : ""));

  return (
    <div
      data-mockup-header
      className="flex shrink-0 items-center gap-3 px-3 py-2"
      style={{ backgroundColor, color: textColor }}
    >
      {leadingIcon}
      <AvatarPlaceholder
        name={other?.name ?? "Group"}
        avatarUrl={other?.avatarUrl}
        size={34}
      />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-semibold">{title}</div>
        {subtitle ? (
          <div
            className="truncate text-xs"
            style={{ color: subtitleColor ?? textColor, opacity: 0.8 }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
      {trailingIcons}
    </div>
  );
}
