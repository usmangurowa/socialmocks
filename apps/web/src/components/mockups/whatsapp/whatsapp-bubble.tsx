import type { ChatTheme, Message, Participant } from "@/types/editor";

import { MessageBubble } from "../shared/message-bubble";

interface WhatsappBubbleProps {
  message: Message;
  sender?: Participant;
  isOutgoing: boolean;
  theme: ChatTheme;
  showSenderName?: boolean;
}

const CheckIcon = ({ color }: { color: string }) => (
  <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
    <path
      d="M1 5.5L4.5 9L11 1.5"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DoubleCheckIcon = ({ color }: { color: string }) => (
  <svg width="18" height="11" viewBox="0 0 18 11" fill="none">
    <path
      d="M1 5.5L4.5 9L11 1.5"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.5 5.5L10 9L16.5 1.5"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function StatusTicks({ status }: { status: Message["status"] }) {
  const readColor = "#53bdeb";
  const grayColor = "rgba(0,0,0,0.45)";
  if (status === "sent") return <CheckIcon color={grayColor} />;
  if (status === "delivered") return <DoubleCheckIcon color={grayColor} />;
  return <DoubleCheckIcon color={readColor} />;
}

export function WhatsappBubble({
  message,
  sender,
  isOutgoing,
  theme,
  showSenderName,
}: WhatsappBubbleProps) {
  const isDark = theme === "dark";
  const bubbleColor = isOutgoing
    ? isDark
      ? "#005c4b"
      : "#dcf8c6"
    : isDark
      ? "#1f2c34"
      : "#ffffff";
  const textColor = isDark ? "#e9edef" : "#111b21";
  const timeColor = isDark ? "rgba(233,237,239,0.6)" : "rgba(0,0,0,0.45)";

  return (
    <MessageBubble
      message={message}
      isOutgoing={isOutgoing}
      style={{
        bubbleColor,
        textColor,
        borderRadius: isOutgoing ? "8px 0px 8px 8px" : "0px 8px 8px 8px",
      }}
      footer={
        <div
          className="mt-0.5 flex items-center gap-1 px-1 text-[11px]"
          style={{ color: timeColor }}
        >
          {showSenderName && sender ? (
            <span className="mr-1 font-medium" style={{ color: "#f97316" }}>
              {sender.name}
            </span>
          ) : null}
          <span>{message.timestamp}</span>
          {isOutgoing && <StatusTicks status={message.status} />}
        </div>
      }
    />
  );
}
