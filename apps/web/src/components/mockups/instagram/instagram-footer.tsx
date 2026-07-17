import type { ChatTheme } from "@/types/editor";

import { InputFooter } from "../shared/input-footer";

interface InstagramFooterProps {
  theme: ChatTheme;
}

const CameraIcon = ({ color }: { color: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="6"
      width="18"
      height="13"
      rx="3"
      stroke={color}
      strokeWidth="1.7"
    />
    <circle cx="12" cy="12.5" r="3.2" stroke={color} strokeWidth="1.7" />
  </svg>
);

const MicIcon = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect
      x="9"
      y="2"
      width="6"
      height="12"
      rx="3"
      stroke={color}
      strokeWidth="1.7"
    />
    <path
      d="M5 11C5 14.87 8.13 18 12 18C15.87 18 19 14.87 19 11"
      stroke={color}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

const ImageIcon = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="4"
      width="18"
      height="16"
      rx="2.5"
      stroke={color}
      strokeWidth="1.7"
    />
    <circle cx="9" cy="10" r="1.5" fill={color} />
    <path
      d="M4 17L9 12L13 16L16 13L20 17"
      stroke={color}
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

const StickerIcon = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.7" />
    <circle cx="9" cy="10" r="1" fill={color} />
    <circle cx="15" cy="10" r="1" fill={color} />
    <path
      d="M8.5 14.5C9.5 16 14.5 16 15.5 14.5"
      stroke={color}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

export function InstagramFooter({ theme }: InstagramFooterProps) {
  const isDark = theme === "dark";
  const backgroundColor = isDark ? "#000000" : "#ffffff";
  const iconColor = isDark ? "#ffffff" : "#000000";
  const inputBg = isDark ? "#262626" : "#efefef";

  return (
    <InputFooter
      backgroundColor={backgroundColor}
      textColor={iconColor}
      inputBackground={inputBg}
      placeholder="Message..."
      leadingIcons={<CameraIcon color={iconColor} />}
      trailingIcons={
        <div className="flex items-center gap-3">
          <MicIcon color={iconColor} />
          <ImageIcon color={iconColor} />
          <StickerIcon color={iconColor} />
        </div>
      }
    />
  );
}
