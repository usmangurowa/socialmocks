/**
 * Core type definitions for the SocialMocks chat mockup editor.
 */

export type Platform = "whatsapp" | "imessage" | "instagram";

export type ChatType = "direct" | "group";

export type OS = "ios" | "android";

export type ChatTheme = "light" | "dark";

export type TimeFormat = "12h" | "24h";

export type Viewport = "mobile" | "desktop";

export type MessageStatus = "sent" | "delivered" | "read";

export type MessageType = "text" | "image";

export type StatusState = "online" | "offline" | "typing" | "last-seen";

export interface Reaction {
  id: string;
  emoji: string;
  /** Optional count, used to display an aggregate reaction pill. */
  count?: number;
}

export interface Participant {
  id: string;
  name: string;
  avatarUrl?: string;
  statusText?: string;
  statusState: StatusState;
  /** True for the device owner - their messages render as "outgoing". */
  isCurrentUser: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  status: MessageStatus;
  reactions: Reaction[];
  imageUrl?: string;
  type: MessageType;
}

export interface DeviceSettings {
  os: OS;
  chatTheme: ChatTheme;
  systemTime: string;
  timeFormat: TimeFormat;
  batteryPercent: number;
  showWifi: boolean;
  showCellular: boolean;
  showStatusBar: boolean;
  showHeader: boolean;
  showFooter: boolean;
  viewport: Viewport;
}

export interface EditorState {
  platform: Platform;
  chatType: ChatType;
  device: DeviceSettings;
  participants: Participant[];
  messages: Message[];
}

export interface EditorActions {
  addMessage: (message?: Partial<Message>) => void;
  updateMessage: (id: string, patch: Partial<Message>) => void;
  deleteMessage: (id: string) => void;
  reorderMessages: (fromIndex: number, toIndex: number) => void;
  addParticipant: (participant?: Partial<Participant>) => void;
  updateParticipant: (id: string, patch: Partial<Participant>) => void;
  deleteParticipant: (id: string) => void;
  reset: () => void;
  loadExample: () => void;
  setPlatform: (platform: Platform) => void;
  setChatType: (chatType: ChatType) => void;
  updateDevice: (patch: Partial<DeviceSettings>) => void;
  undo: () => void;
  redo: () => void;
}

export type EditorStore = EditorState & EditorActions;
