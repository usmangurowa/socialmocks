import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editor - SocialMocks",
  description: "Design realistic WhatsApp, iMessage, and Instagram DM mockups.",
};

export default function EditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
