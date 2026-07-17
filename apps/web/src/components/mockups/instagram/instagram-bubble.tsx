import type { ChatTheme, Message } from "@/types/editor";

import { MessageBubble } from "../shared/message-bubble";

interface InstagramBubbleProps {
  message: Message;
  isOutgoing: boolean;
  theme: ChatTheme;
}

const IG_GRADIENT =
  "linear-gradient(45deg, #c13584, #e1306c, #fd1d1d, #f56040, #f77737, #fcaf45, #ffdc80)";

export function InstagramBubble({
  message,
  isOutgoing,
  theme,
}: InstagramBubbleProps) {
  const isDark = theme === "dark";
  const bubbleColor = isOutgoing ? IG_GRADIENT : isDark ? "#262626" : "#efefef";
  const textColor = isOutgoing ? "#ffffff" : isDark ? "#ffffff" : "#000000";
  const timeColor = isDark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)";

  return (
    <MessageBubble
      message={message}
      isOutgoing={isOutgoing}
      style={{
        bubbleColor,
        textColor,
        borderRadius: "22px",
      }}
      footer={
        <div className="mt-0.5 px-2 text-[10.5px]" style={{ color: timeColor }}>
          {message.timestamp}
        </div>
      }
    />
  );
}
