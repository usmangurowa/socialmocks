import type {
  ChatType,
  DeviceSettings,
  Message,
  Participant,
} from "@/types/editor";

import { StatusBar } from "../shared/status-bar";
import { WhatsappBubble } from "./whatsapp-bubble";
import { WhatsappFooter } from "./whatsapp-footer";
import { WhatsappHeader } from "./whatsapp-header";

interface WhatsappMockupProps {
  chatType: ChatType;
  device: DeviceSettings;
  participants: Participant[];
  messages: Message[];
}

const WHATSAPP_BG_PATTERN =
  "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.04) 1px, transparent 0)";

export function WhatsappMockup({
  chatType,
  device,
  participants,
  messages,
}: WhatsappMockupProps) {
  const isDark = device.chatTheme === "dark";
  const bodyBg = isDark ? "#0b141a" : "#e5ddd5";
  const width = device.viewport === "desktop" ? 760 : 390;
  const height = device.viewport === "desktop" ? 560 : 844;

  return (
    <div
      data-mockup-target
      className="flex flex-col overflow-hidden rounded-[2.25rem] shadow-2xl"
      style={{
        width,
        height,
        backgroundColor: bodyBg,
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {device.showStatusBar && (
        <div style={{ backgroundColor: isDark ? "#1f2c34" : "#075e54" }}>
          <StatusBar device={device} platform="whatsapp" tone="light" />
        </div>
      )}
      {device.showHeader && (
        <WhatsappHeader
          chatType={chatType}
          participants={participants}
          theme={device.chatTheme}
        />
      )}

      <div
        className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-3 py-3"
        style={{
          backgroundColor: bodyBg,
          backgroundImage: WHATSAPP_BG_PATTERN,
          backgroundSize: "18px 18px",
        }}
      >
        {messages.map((message) => {
          const sender = participants.find((p) => p.id === message.senderId);
          const isOutgoing = sender?.isCurrentUser ?? false;
          return (
            <WhatsappBubble
              key={message.id}
              message={message}
              sender={sender}
              isOutgoing={isOutgoing}
              theme={device.chatTheme}
              showSenderName={chatType === "group" && !isOutgoing}
            />
          );
        })}
      </div>

      {device.showFooter && <WhatsappFooter theme={device.chatTheme} />}
    </div>
  );
}
