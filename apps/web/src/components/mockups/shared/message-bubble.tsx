import type { Message } from "@/types/editor";

export interface MessageBubbleStyle {
  bubbleColor: string;
  textColor: string;
  borderRadius?: string;
  tailSide?: "left" | "right" | "none";
}

interface MessageBubbleProps {
  message: Message;
  isOutgoing: boolean;
  style: MessageBubbleStyle;
  /** Rendered below the bubble text (e.g. timestamp + read receipt). */
  footer?: React.ReactNode;
  /** Rendered as reaction pills overlapping the bubble corner. */
  reactionsClassName?: string;
  maxWidthClassName?: string;
}

/**
 * Generic, platform-agnostic message bubble. Platform mockups wrap this with
 * their own color/shape presets (see whatsapp-bubble, imessage-bubble,
 * instagram-bubble).
 */
export function MessageBubble({
  message,
  isOutgoing,
  style,
  footer,
  reactionsClassName,
  maxWidthClassName = "max-w-[75%]",
}: MessageBubbleProps) {
  return (
    <div
      className={`relative flex flex-col ${isOutgoing ? "items-end self-end" : "items-start self-start"} ${maxWidthClassName}`}
    >
      <div
        className="px-3 py-2 text-[14.5px] leading-snug break-words shadow-sm"
        style={{
          background: style.bubbleColor,
          color: style.textColor,
          borderRadius: style.borderRadius ?? "18px",
        }}
      >
        {message.type === "image" && message.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={message.imageUrl}
            alt="attachment"
            className="mb-1 max-h-56 w-full rounded-lg object-cover"
          />
        ) : null}
        {message.text ? <span>{message.text}</span> : null}
      </div>

      {message.reactions.length > 0 && (
        <div
          className={`z-10 -mt-2 flex gap-0.5 ${isOutgoing ? "mr-2" : "ml-2"} ${reactionsClassName ?? ""}`}
        >
          {message.reactions.map((reaction) => (
            <span
              key={reaction.id}
              className="flex items-center gap-0.5 rounded-full border border-black/5 bg-white px-1.5 py-0.5 text-[11px] shadow-sm dark:border-white/10 dark:bg-neutral-700"
            >
              {reaction.emoji}
              {reaction.count && reaction.count > 1 ? (
                <span className="text-[10px] text-neutral-500 dark:text-neutral-300">
                  {reaction.count}
                </span>
              ) : null}
            </span>
          ))}
        </div>
      )}

      {footer}
    </div>
  );
}
