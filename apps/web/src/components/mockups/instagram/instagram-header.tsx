import type { ChatTheme, ChatType, Participant } from "@/types/editor";

import { ChatHeader } from "../shared/chat-header";

interface InstagramHeaderProps {
  chatType: ChatType;
  participants: Participant[];
  theme: ChatTheme;
}

const BackArrow = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M19 12H5M5 12L11 6M5 12L11 18"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ color }: { color: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.6" />
    <path
      d="M12 11V16"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="12" cy="8" r="1" fill={color} />
  </svg>
);

const PhoneIcon = ({ color }: { color: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M6.6 10.8C8 13.6 10.4 16 13.2 17.4L15.4 15.2C15.7 14.9 16.1 14.8 16.5 15C17.7 15.4 19 15.6 20.3 15.6C20.9 15.6 21.3 16 21.3 16.6V20.3C21.3 20.9 20.9 21.3 20.3 21.3C10.8 21.3 3 13.5 3 4C3 3.4 3.4 3 4 3H7.7C8.3 3 8.7 3.4 8.7 4C8.7 5.2 8.9 6.5 9.3 7.7C9.4 8.1 9.3 8.5 9.1 8.8L6.6 10.8Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

export function InstagramHeader({
  chatType,
  participants,
  theme,
}: InstagramHeaderProps) {
  const isDark = theme === "dark";
  const backgroundColor = isDark ? "#000000" : "#ffffff";
  const color = isDark ? "#ffffff" : "#000000";

  return (
    <div
      className="border-b"
      style={{
        backgroundColor,
        borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
      }}
    >
      <ChatHeader
        platform="instagram"
        chatType={chatType}
        participants={participants}
        backgroundColor={backgroundColor}
        textColor={color}
        subtitleColor={isDark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)"}
        leadingIcon={<BackArrow color={color} />}
        trailingIcons={
          <div className="flex items-center gap-4">
            <PhoneIcon color={color} />
            <InfoIcon color={color} />
          </div>
        }
      />
    </div>
  );
}
