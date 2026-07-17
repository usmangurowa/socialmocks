import { useEditorStore } from "@/store/editor-store";
import { beforeEach, describe, expect, it } from "vitest";

describe("editor-store", () => {
  beforeEach(() => {
    useEditorStore.getState().loadExample();
  });

  it("loads the example conversation with participants and messages", () => {
    const state = useEditorStore.getState();
    expect(state.participants.length).toBeGreaterThanOrEqual(2);
    expect(state.messages.length).toBeGreaterThanOrEqual(8);
    expect(state.platform).toBe("whatsapp");
  });

  it("adds a new message", () => {
    const before = useEditorStore.getState().messages.length;
    useEditorStore.getState().addMessage({ text: "Hello world" });
    const after = useEditorStore.getState();
    expect(after.messages.length).toBe(before + 1);
    expect(after.messages[after.messages.length - 1]?.text).toBe("Hello world");
  });

  it("updates an existing message", () => {
    const state = useEditorStore.getState();
    const target = state.messages[0];
    expect(target).toBeDefined();
    if (!target) return;

    useEditorStore
      .getState()
      .updateMessage(target.id, { text: "Updated text" });

    const updated = useEditorStore
      .getState()
      .messages.find((m) => m.id === target.id);
    expect(updated?.text).toBe("Updated text");
  });

  it("deletes a message", () => {
    const state = useEditorStore.getState();
    const target = state.messages[0];
    expect(target).toBeDefined();
    if (!target) return;

    const before = state.messages.length;
    useEditorStore.getState().deleteMessage(target.id);
    const after = useEditorStore.getState();
    expect(after.messages.length).toBe(before - 1);
    expect(after.messages.find((m) => m.id === target.id)).toBeUndefined();
  });

  it("reorders messages", () => {
    const state = useEditorStore.getState();
    const firstId = state.messages[0]?.id;
    const secondId = state.messages[1]?.id;
    expect(firstId).toBeDefined();
    expect(secondId).toBeDefined();

    useEditorStore.getState().reorderMessages(0, 1);
    const after = useEditorStore.getState();
    expect(after.messages[0]?.id).toBe(secondId);
    expect(after.messages[1]?.id).toBe(firstId);
  });

  it("adds a participant", () => {
    const before = useEditorStore.getState().participants.length;
    useEditorStore.getState().addParticipant({ name: "New Friend" });
    const after = useEditorStore.getState();
    expect(after.participants.length).toBe(before + 1);
    expect(
      after.participants.find((p) => p.name === "New Friend"),
    ).toBeDefined();
  });

  it("reassigns messages from a deleted participant to the remaining first participant", () => {
    useEditorStore.getState().addParticipant({ name: "Temp Person" });
    const state = useEditorStore.getState();
    const tempParticipant = state.participants.find(
      (p) => p.name === "Temp Person",
    );
    expect(tempParticipant).toBeDefined();
    if (!tempParticipant) return;

    useEditorStore
      .getState()
      .addMessage({ senderId: tempParticipant.id, text: "From temp" });

    useEditorStore.getState().deleteParticipant(tempParticipant.id);

    const after = useEditorStore.getState();
    const fallbackId = after.participants[0]?.id;
    expect(
      after.participants.find((p) => p.id === tempParticipant.id),
    ).toBeUndefined();
    const reassigned = after.messages.find((m) => m.text === "From temp");
    expect(reassigned?.senderId).toBe(fallbackId);
  });

  it("resets to an empty conversation", () => {
    useEditorStore.getState().reset();
    const state = useEditorStore.getState();
    expect(state.messages.length).toBe(0);
  });

  it("reloads the example conversation after a reset", () => {
    useEditorStore.getState().reset();
    useEditorStore.getState().loadExample();
    const state = useEditorStore.getState();
    expect(state.messages.length).toBeGreaterThanOrEqual(8);
  });

  it("switches platforms", () => {
    useEditorStore.getState().setPlatform("imessage");
    expect(useEditorStore.getState().platform).toBe("imessage");
    useEditorStore.getState().setPlatform("instagram");
    expect(useEditorStore.getState().platform).toBe("instagram");
  });

  it("supports undo after a mutation", () => {
    const before = useEditorStore.getState().messages.length;
    useEditorStore.getState().addMessage({ text: "Undo me" });
    expect(useEditorStore.getState().messages.length).toBe(before + 1);

    useEditorStore.getState().undo();
    expect(useEditorStore.getState().messages.length).toBe(before);
  });
});
