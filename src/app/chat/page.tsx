import type { Metadata } from "next";
import { ChatInterface } from "@/components/chat/ChatInterface";

export const metadata: Metadata = {
  title: { absolute: "Ask TKG | The Khan Group" },
  description:
    "Ask TKG is The Khan Group's 24/7 real estate concierge. Ask about services, coverage areas, and process, or book a complimentary consultation.",
  alternates: { canonical: "/chat" },
};

export default function ChatPage() {
  return (
    <div className="fixed inset-0 top-[72px] z-30 flex flex-col bg-white">
      {/*
        Task 2.1 requires exactly one H1 per page. The chat UI is all interface,
        so the page's H1 is visually hidden rather than absent — the alternative
        is a page that announces nothing to a screen reader landing on it.
      */}
      <h1 className="sr-only">Ask TKG — The Khan Group&apos;s real estate concierge</h1>
      <ChatInterface />
    </div>
  );
}
