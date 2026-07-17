import type {
  ChatType,
  DeviceSettings,
  Message,
  Participant,
} from "@/types/editor";

import { StatusBar } from "../shared/status-bar";
import { InstagramBubble } from "./instagram-bubble";
import { InstagramFooter } from "./instagram-footer";
import { InstagramHeader } from "./instagram-header";

interface InstagramMockupProps {
  chatType: ChatType;
  device: DeviceSettings;
  participants: Participant[];
  messages: Message[];
}

export function InstagramMockup({
  chatType,
  device,
  participants,
  messages,
}: InstagramMockupProps) {
  const isDark = device.chatTheme === "dark";
  const bodyBg = isDark ? "#000000" : "#ffffff";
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
        <div style={{ backgroundColor: bodyBg }}>
          <StatusBar
            device={device}
            platform="instagram"
            tone={isDark ? "light" : "dark"}
          />
        </div>
      )}
      {device.showHeader && (
        <InstagramHeader
          chatType={chatType}
          participants={participants}
          theme={device.chatTheme}
        />
      )}

      <div
        className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-3 py-3"
        style={{ backgroundColor: bodyBg }}
      >
        {messages.map((message) => {
          const sender = participants.find((p) => p.id === message.senderId);
          const isOutgoing = sender?.isCurrentUser ?? false;
          return (
            <InstagramBubble
              key={message.id}
              message={message}
              isOutgoing={isOutgoing}
              theme={device.chatTheme}
            />
          );
        })}
      </div>

      {device.showFooter && <InstagramFooter theme={device.chatTheme} />}
    </div>
  );
}
