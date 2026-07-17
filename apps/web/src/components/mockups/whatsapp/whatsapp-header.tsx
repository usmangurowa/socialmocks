import type { ChatTheme, ChatType, Participant } from "@/types/editor";

import { ChatHeader } from "../shared/chat-header";

interface WhatsappHeaderProps {
  chatType: ChatType;
  participants: Participant[];
  theme: ChatTheme;
}

const BackIcon = ({ color }: { color: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M15 18L9 12L15 6"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const VideoIcon = ({ color }: { color: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M15 8L21 5V19L15 16"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect
      x="3"
      y="6"
      width="12"
      height="12"
      rx="2"
      stroke={color}
      strokeWidth="2"
    />
  </svg>
);

const CallIcon = ({ color }: { color: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M6.6 10.8C8 13.6 10.4 16 13.2 17.4L15.4 15.2C15.7 14.9 16.1 14.8 16.5 15C17.7 15.4 19 15.6 20.3 15.6C20.9 15.6 21.3 16 21.3 16.6V20.3C21.3 20.9 20.9 21.3 20.3 21.3C10.8 21.3 3 13.5 3 4C3 3.4 3.4 3 4 3H7.7C8.3 3 8.7 3.4 8.7 4C8.7 5.2 8.9 6.5 9.3 7.7C9.4 8.1 9.3 8.5 9.1 8.8L6.6 10.8Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

export function WhatsappHeader({
  chatType,
  participants,
  theme,
}: WhatsappHeaderProps) {
  const isDark = theme === "dark";
  const backgroundColor = isDark ? "#1f2c34" : "#075e54";
  const color = "#ffffff";

  return (
    <ChatHeader
      platform="whatsapp"
      chatType={chatType}
      participants={participants}
      backgroundColor={backgroundColor}
      textColor={color}
      subtitleColor="rgba(255,255,255,0.8)"
      leadingIcon={<BackIcon color={color} />}
      trailingIcons={
        <div className="flex items-center gap-4">
          <VideoIcon color={color} />
          <CallIcon color={color} />
        </div>
      }
    />
  );
}
