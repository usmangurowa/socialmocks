import type {
  ChatType,
  DeviceSettings,
  Message,
  Participant,
} from "@/types/editor";

import { InputFooter } from "../shared/input-footer";
import { StatusBar } from "../shared/status-bar";
import { ImessageBubble } from "./imessage-bubble";
import { ImessageHeader } from "./imessage-header";

interface ImessageMockupProps {
  chatType: ChatType;
  device: DeviceSettings;
  participants: Participant[];
  messages: Message[];
}

const CameraIcon = ({ color }: { color: string }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="11" stroke={color} strokeWidth="1.6" />
    <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.6" />
  </svg>
);

const MicIconOutline = ({ color }: { color: string }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="11" stroke={color} strokeWidth="1.6" />
    <rect
      x="9.5"
      y="6.5"
      width="5"
      height="8"
      rx="2.5"
      stroke={color}
      strokeWidth="1.4"
    />
  </svg>
);

const SendArrow = () => (
  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#007aff]">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 19V5M12 5L6 11M12 5L18 11"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export function ImessageMockup({
  chatType,
  device,
  participants,
  messages,
}: ImessageMockupProps) {
  const isDark = device.chatTheme === "dark";
  const bodyBg = isDark ? "#000000" : "#ffffff";
  const width = device.viewport === "desktop" ? 760 : 390;
  const height = device.viewport === "desktop" ? 560 : 844;
  const iconColor = isDark ? "#ffffff" : "#8e8e93";

  const lastOutgoingId = [...messages]
    .reverse()
    .find(
      (m) => participants.find((p) => p.id === m.senderId)?.isCurrentUser,
    )?.id;

  return (
    <div
      data-mockup-target
      className="flex flex-col overflow-hidden rounded-[2.25rem] shadow-2xl"
      style={{
        width,
        height,
        backgroundColor: bodyBg,
        fontFamily:
          "-apple-system, 'SF Pro Text', BlinkMacSystemFont, Helvetica, Arial, sans-serif",
      }}
    >
      {device.showStatusBar && (
        <div style={{ backgroundColor: bodyBg }}>
          <StatusBar
            device={device}
            platform="imessage"
            tone={isDark ? "light" : "dark"}
          />
        </div>
      )}
      {device.showHeader && (
        <ImessageHeader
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
            <ImessageBubble
              key={message.id}
              message={message}
              isOutgoing={isOutgoing}
              theme={device.chatTheme}
              isLastOutgoing={message.id === lastOutgoingId}
            />
          );
        })}
      </div>

      {device.showFooter && (
        <InputFooter
          backgroundColor={bodyBg}
          textColor={iconColor}
          inputBackground={isDark ? "#1c1c1e" : "#f2f2f7"}
          placeholder="iMessage"
          placeholderColor={isDark ? "#8e8e93" : "#8e8e93"}
          leadingIcons={<CameraIcon color={iconColor} />}
          trailingIcons={
            <div className="flex items-center gap-2">
              <MicIconOutline color={iconColor} />
              <SendArrow />
            </div>
          }
        />
      )}
    </div>
  );
}
