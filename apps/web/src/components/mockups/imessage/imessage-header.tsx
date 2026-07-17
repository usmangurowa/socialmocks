import type { ChatTheme, ChatType, Participant } from "@/types/editor";

import { ChatHeader } from "../shared/chat-header";

interface ImessageHeaderProps {
  chatType: ChatType;
  participants: Participant[];
  theme: ChatTheme;
}

const ChevronIcon = ({ color }: { color: string }) => (
  <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
    <path
      d="M12 2L3 11L12 20"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const VideoCamIcon = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M15 8L21 5V19L15 16"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect
      x="3"
      y="6"
      width="12"
      height="12"
      rx="2.5"
      stroke={color}
      strokeWidth="1.8"
    />
  </svg>
);

export function ImessageHeader({
  chatType,
  participants,
  theme,
}: ImessageHeaderProps) {
  const isDark = theme === "dark";
  const backgroundColor = isDark ? "#000000" : "#f7f7f8";
  const color = isDark ? "#ffffff" : "#000000";
  const accent = "#007aff";

  return (
    <div className="flex flex-col" style={{ backgroundColor }}>
      <ChatHeader
        platform="imessage"
        chatType={chatType}
        participants={participants}
        backgroundColor={backgroundColor}
        textColor={color}
        subtitleColor={isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)"}
        leadingIcon={<ChevronIcon color={accent} />}
        trailingIcons={<VideoCamIcon color={accent} />}
      />
      <div
        className="h-px w-full"
        style={{
          backgroundColor: isDark
            ? "rgba(255,255,255,0.15)"
            : "rgba(0,0,0,0.1)",
        }}
      />
    </div>
  );
}
