import type { ChatTheme } from "@/types/editor";

import { InputFooter } from "../shared/input-footer";

interface WhatsappFooterProps {
  theme: ChatTheme;
}

const IconWrap = ({ children }: { children: React.ReactNode }) => (
  <div className="flex shrink-0 items-center justify-center opacity-90">
    {children}
  </div>
);

const EmojiIcon = ({ color }: { color: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.6" />
    <circle cx="9" cy="10" r="1" fill={color} />
    <circle cx="15" cy="10" r="1" fill={color} />
    <path
      d="M8.5 14.5C9.5 16 14.5 16 15.5 14.5"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const ClipIcon = ({ color }: { color: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M8 12L15.5 4.5C17 3 19.5 3 21 4.5C22.5 6 22.5 8.5 21 10L12.5 18.5C10 21 6 21 3.5 18.5C1 16 1 12 3.5 9.5L11.5 1.5"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const CameraIcon = ({ color }: { color: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="7"
      width="18"
      height="13"
      rx="2"
      stroke={color}
      strokeWidth="1.6"
    />
    <circle cx="12" cy="13.5" r="3.5" stroke={color} strokeWidth="1.6" />
    <path d="M8 7L9.5 4H14.5L16 7" stroke={color} strokeWidth="1.6" />
  </svg>
);

const MicIcon = ({ color }: { color: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect
      x="9"
      y="2"
      width="6"
      height="12"
      rx="3"
      stroke={color}
      strokeWidth="1.6"
    />
    <path
      d="M5 11C5 14.87 8.13 18 12 18C15.87 18 19 14.87 19 11"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M12 18V22"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export function WhatsappFooter({ theme }: WhatsappFooterProps) {
  const isDark = theme === "dark";
  const backgroundColor = isDark ? "#1f2c34" : "#f0f0f0";
  const inputBackground = isDark ? "#2a3942" : "#ffffff";
  const iconColor = isDark ? "#aebac1" : "#54656f";

  return (
    <InputFooter
      backgroundColor={backgroundColor}
      textColor={iconColor}
      inputBackground={inputBackground}
      placeholderColor={isDark ? "#8696a0" : "#8696a0"}
      leadingIcons={
        <IconWrap>
          <EmojiIcon color={iconColor} />
        </IconWrap>
      }
      trailingIcons={
        <div className="flex items-center gap-3">
          <IconWrap>
            <ClipIcon color={iconColor} />
          </IconWrap>
          <IconWrap>
            <CameraIcon color={iconColor} />
          </IconWrap>
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full"
            style={{ backgroundColor: "#00a884" }}
          >
            <MicIcon color="#ffffff" />
          </div>
        </div>
      }
    />
  );
}
