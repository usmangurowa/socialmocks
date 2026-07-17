import type {
  DeviceSettings,
  EditorState,
  EditorStore,
  Message,
  Participant,
} from "@/types/editor";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const genId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const defaultDevice: DeviceSettings = {
  os: "ios",
  chatTheme: "light",
  systemTime: "9:41",
  timeFormat: "12h",
  batteryPercent: 85,
  showWifi: true,
  showCellular: true,
  showStatusBar: true,
  showHeader: true,
  showFooter: true,
  viewport: "mobile",
};

const CURRENT_USER_ID = "me";
const FRIEND_ID = "friend-1";

const exampleParticipants: Participant[] = [
  {
    id: CURRENT_USER_ID,
    name: "You",
    statusState: "online",
    isCurrentUser: true,
  },
  {
    id: FRIEND_ID,
    name: "Jordan Casey",
    statusText: "online",
    statusState: "online",
    isCurrentUser: false,
  },
];

const exampleMessages: Message[] = [
  {
    id: genId(),
    senderId: FRIEND_ID,
    text: "Hey! Are we still on for the trip this weekend?",
    timestamp: "9:12 AM",
    status: "read",
    reactions: [],
    type: "text",
  },
  {
    id: genId(),
    senderId: CURRENT_USER_ID,
    text: "Yes! I just booked the cabin 🎉",
    timestamp: "9:13 AM",
    status: "read",
    reactions: [{ id: genId(), emoji: "🎉", count: 1 }],
    type: "text",
  },
  {
    id: genId(),
    senderId: FRIEND_ID,
    text: "No way, that's amazing news",
    timestamp: "9:14 AM",
    status: "read",
    reactions: [],
    type: "text",
  },
  {
    id: genId(),
    senderId: FRIEND_ID,
    text: "What time should we leave on Friday?",
    timestamp: "9:15 AM",
    status: "read",
    reactions: [],
    type: "text",
  },
  {
    id: genId(),
    senderId: CURRENT_USER_ID,
    text: "Let's aim for 6am to beat traffic",
    timestamp: "9:20 AM",
    status: "read",
    reactions: [{ id: genId(), emoji: "👍", count: 2 }],
    type: "text",
  },
  {
    id: genId(),
    senderId: CURRENT_USER_ID,
    text: "I'll bring snacks and the speaker",
    timestamp: "9:21 AM",
    status: "delivered",
    reactions: [],
    type: "text",
  },
  {
    id: genId(),
    senderId: FRIEND_ID,
    text: "Perfect, I'll handle the coffee run ☕",
    timestamp: "9:22 AM",
    status: "read",
    reactions: [{ id: genId(), emoji: "☕", count: 1 }],
    type: "text",
  },
  {
    id: genId(),
    senderId: FRIEND_ID,
    text: "Can't wait, this is going to be so fun",
    timestamp: "9:23 AM",
    status: "read",
    reactions: [],
    type: "text",
  },
  {
    id: genId(),
    senderId: CURRENT_USER_ID,
    text: "Same here! See you Friday 😊",
    timestamp: "9:25 AM",
    status: "sent",
    reactions: [],
    type: "text",
  },
];

const buildInitialState = (): EditorState => ({
  platform: "whatsapp",
  chatType: "direct",
  device: { ...defaultDevice },
  participants: exampleParticipants.map((p) => ({ ...p })),
  messages: exampleMessages.map((m) => ({
    ...m,
    reactions: m.reactions.map((r) => ({ ...r })),
  })),
});

const emptyState = (): EditorState => ({
  platform: "whatsapp",
  chatType: "direct",
  device: { ...defaultDevice },
  participants: [
    {
      id: CURRENT_USER_ID,
      name: "You",
      statusState: "online",
      isCurrentUser: true,
    },
    {
      id: genId(),
      name: "New Contact",
      statusState: "offline",
      isCurrentUser: false,
    },
  ],
  messages: [],
});

interface HistoryState {
  _past: EditorState[];
  _future: EditorState[];
}

type FullStore = EditorStore & HistoryState;

const MAX_HISTORY = 50;

const snapshot = (state: EditorState): EditorState => ({
  platform: state.platform,
  chatType: state.chatType,
  device: { ...state.device },
  participants: state.participants.map((p) => ({ ...p })),
  messages: state.messages.map((m) => ({
    ...m,
    reactions: m.reactions.map((r) => ({ ...r })),
  })),
});

export const useEditorStore = create<FullStore>()(
  persist(
    (set, get) => ({
      ...buildInitialState(),
      _past: [],
      _future: [],

      addMessage: (message) => {
        const state = get();
        const senderId =
          message?.senderId ?? state.participants[0]?.id ?? "unknown";
        const newMessage: Message = {
          id: genId(),
          senderId,
          text: message?.text ?? "New message",
          timestamp:
            message?.timestamp ??
            new Date().toLocaleTimeString([], {
              hour: "numeric",
              minute: "2-digit",
            }),
          status: message?.status ?? "sent",
          reactions: message?.reactions ?? [],
          imageUrl: message?.imageUrl,
          type: message?.type ?? "text",
        };
        set({
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: [],
          messages: [...state.messages, newMessage],
        });
      },

      updateMessage: (id, patch) => {
        const state = get();
        set({
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: [],
          messages: state.messages.map((m) =>
            m.id === id ? { ...m, ...patch } : m,
          ),
        });
      },

      deleteMessage: (id) => {
        const state = get();
        set({
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: [],
          messages: state.messages.filter((m) => m.id !== id),
        });
      },

      reorderMessages: (fromIndex, toIndex) => {
        const state = get();
        const messages = [...state.messages];
        if (
          fromIndex < 0 ||
          fromIndex >= messages.length ||
          toIndex < 0 ||
          toIndex >= messages.length
        ) {
          return;
        }
        const [moved] = messages.splice(fromIndex, 1);
        if (!moved) return;
        messages.splice(toIndex, 0, moved);
        set({
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: [],
          messages,
        });
      },

      addParticipant: (participant) => {
        const state = get();
        const newParticipant: Participant = {
          id: genId(),
          name: participant?.name ?? "New Person",
          avatarUrl: participant?.avatarUrl,
          statusText: participant?.statusText,
          statusState: participant?.statusState ?? "offline",
          isCurrentUser: participant?.isCurrentUser ?? false,
        };
        set({
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: [],
          participants: [...state.participants, newParticipant],
        });
      },

      updateParticipant: (id, patch) => {
        const state = get();
        let participants = state.participants.map((p) =>
          p.id === id ? { ...p, ...patch } : p,
        );
        // Only one participant can be the current user at a time.
        if (patch.isCurrentUser) {
          participants = participants.map((p) =>
            p.id === id ? p : { ...p, isCurrentUser: false },
          );
        }
        set({
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: [],
          participants,
        });
      },

      deleteParticipant: (id) => {
        const state = get();
        const remaining = state.participants.filter((p) => p.id !== id);
        const fallbackId = remaining[0]?.id ?? "unknown";
        const messages = state.messages.map((m) =>
          m.senderId === id ? { ...m, senderId: fallbackId } : m,
        );
        set({
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: [],
          participants: remaining,
          messages,
        });
      },

      setPlatform: (platform) => {
        const state = get();
        set({
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: [],
          platform,
        });
      },

      setChatType: (chatType) => {
        const state = get();
        set({
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: [],
          chatType,
        });
      },

      updateDevice: (patch) => {
        const state = get();
        set({
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: [],
          device: { ...state.device, ...patch },
        });
      },

      reset: () => {
        set({ ...emptyState(), _past: [], _future: [] });
      },

      loadExample: () => {
        set({ ...buildInitialState(), _past: [], _future: [] });
      },

      undo: () => {
        const state = get();
        const previous = state._past[state._past.length - 1];
        if (!previous) return;
        set({
          ...previous,
          _past: state._past.slice(0, -1),
          _future: [snapshot(state), ...state._future].slice(0, MAX_HISTORY),
        });
      },

      redo: () => {
        const state = get();
        const next = state._future[0];
        if (!next) return;
        set({
          ...next,
          _past: [...state._past, snapshot(state)].slice(-MAX_HISTORY),
          _future: state._future.slice(1),
        });
      },
    }),
    {
      name: "socialmocks-editor",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        platform: state.platform,
        chatType: state.chatType,
        device: state.device,
        participants: state.participants,
        messages: state.messages,
      }),
    },
  ),
);
