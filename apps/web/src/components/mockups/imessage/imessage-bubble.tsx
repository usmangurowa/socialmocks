import type { ChatTheme, Message } from "@/types/editor";

import { MessageBubble } from "../shared/message-bubble";

interface ImessageBubbleProps {
  message: Message;
  isOutgoing: boolean;
  theme: ChatTheme;
  isLastOutgoing: boolean;
}

export function ImessageBubble({
  message,
  isOutgoing,
  theme,
  isLastOutgoing,
}: ImessageBubbleProps) {
  const isDark = theme === "dark";
  const bubbleColor = isOutgoing ? "#007aff" : isDark ? "#3c3c3e" : "#e9e9eb";
  const textColor = isOutgoing ? "#ffffff" : isDark ? "#ffffff" : "#000000";
  const receiptColor = isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.45)";

  const receiptLabel =
    message.status === "read"
      ? "Read"
      : message.status === "delivered"
        ? "Delivered"
        : null;

  return (
    <MessageBubble
      message={message}
      isOutgoing={isOutgoing}
      style={{
        bubbleColor,
        textColor,
        borderRadius: "18px",
      }}
      footer={
        isOutgoing && isLastOutgoing && receiptLabel ? (
          <div
            className="mt-0.5 px-1 text-[11px]"
            style={{ color: receiptColor }}
          >
            {receiptLabel}
          </div>
        ) : undefined
      }
    />
  );
}
