import "./style.css";
import React, { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Home,
  MessageSquareText,
  Newspaper,
  HelpCircle,
  X,
  Send,
  Loader2,
  ChevronLeft,
  Paperclip,
  ChevronRight,
  User,
  Bot,
} from "lucide-react";

type TabName = "Home" | "Messages" | "News" | "Help";
type Sender = "bot" | "you" | "system";

interface Message { id: number; text: string; sender: Sender; time: string; }
interface WidgetContentProps { activeTab: TabName; setActiveTab: (t: TabName) => void; closeWidget: () => void; }
interface MessageBubbleProps { message: Message; }
interface MessagesTabProps { closeWidget: () => void; }

const N8N_WEBHOOK_URL = "https://n8n.propwiseai.in/webhook/8dbbea21-85fa-4bd9-8865-38e11c3e48fa/chat";

const BRAND = {
  primary: "#7C6BFF",
  glow: "0 10px 24px rgba(124,107,255,.35)",
};

const nowHM = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabName>("Home");

  return (
    <>
      {/* Launcher */}
      <div className="fixed bottom-5 right-5 z-[2147483647]">
        {!isOpen && (
          <button
            type="button"
            aria-label="Open chat"
            className="inline-flex items-center justify-center size-14 rounded-[18px] bg-white border border-black/10 shadow-[0_4px_16px_rgba(0,0,0,.08)] hover:brightness-95"
            onClick={() => setIsOpen(true)}
          >
            <Bot className="size-6 text-neutral-900" />
          </button>
        )}
      </div>

      {/* Panel (always light) */}
      {isOpen && (
        <div className="fixed bottom-5 right-5 z-[2147483647]">
          <div
            className="w-[384px] h-[600px] overflow-hidden flex flex-col rounded-[18px] bg-white shadow-[0_24px_60px_rgba(16,24,40,.18)] border border-black/5"
            data-theme="light"
          >
            <WidgetScreens activeTab={activeTab} setActiveTab={setActiveTab} closeWidget={() => setIsOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}

const WidgetScreens: React.FC<WidgetContentProps> = ({ activeTab, setActiveTab, closeWidget }) => {
  return (
    <div className="flex h-full w-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5">
        <h2 className="text-[16px] leading-[22px] font-semibold text-neutral-900">{activeTab}</h2>
        <button className="inline-flex size-9 items-center justify-center rounded-full hover:bg-black/5" onClick={closeWidget} aria-label="Close">
          <X className="size-5 text-neutral-600" />
        </button>
      </div>
      <div className="h-px bg-black/10" />

      {/* Content */}
      <div className="flex-1 overflow-y-auto scroll-invisible">
        {activeTab === "Home" && <HomeScreen />}
        {activeTab === "News" && <NewsScreen />}
        {activeTab === "Messages" && <MessagesListScreen />}
        {activeTab === "Help" && <HelpScreen />}
      </div>

      {/* Bottom nav */}
      <div className="h-px bg-black/10" />
      <BottomNav value={activeTab} onChange={setActiveTab} />
    </div>
  );
};

function BottomNav({ value, onChange }: { value: TabName; onChange: (t: TabName) => void }) {
  const items: Array<{ key: TabName; label: string; icon: React.ReactNode }> = [
    { key: "Home", label: "Home", icon: <Home className="size-5" /> },
    { key: "Messages", label: "Messages", icon: <MessageSquareText className="size-5" /> },
    { key: "News", label: "News", icon: <Newspaper className="size-5" /> },
    { key: "Help", label: "Help", icon: <HelpCircle className="size-5" /> },
  ];
  return (
    <nav className="grid grid-cols-4 items-center px-2 py-2">
      {items.map((it) => {
        const active = value === it.key;
        return (
          <button
            key={it.key}
            onClick={() => onChange(it.key)}
            className={`flex flex-col items-center gap-1 px-2 py-1.5 rounded-[10px] ${active ? "text-neutral-900" : "text-neutral-500"} hover:bg-black/5`}
          >
            <span className={`inline-flex items-center justify-center size-7 rounded-[8px] border ${active ? "border-neutral-900" : "border-neutral-300"}`}>
              {it.icon}
            </span>
            <span className="text-[11px] leading-[14px]">{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

/* Home */
function HomeScreen() {
  return (
    <div className="px-4 pt-2 pb-4">
      {/* Hero */}
      <div
        className="relative overflow-hidden rounded-[18px] p-5 text-white"
        style={{ background: "linear-gradient(180deg, #6B5BFF 0%, #8B80FF 100%)" }}
      >
        <div className="flex items-start justify-between">
          <div className="inline-flex size-8 items-center justify-center rounded-[10px] bg-white/15 backdrop-blur">
            <Bot className="size-4 text-white" />
          </div>
          <button className="inline-flex size-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close hero">
            <X className="size-4 text-white/90" />
          </button>
        </div>

        <div className="mt-4 space-y-1">
          <div className="text-[20px] font-semibold text-white/90">Hi Tushar 👋</div>
          <div className="text-[28px] leading-[34px] font-extrabold tracking-[-0.02em]">How can we help?</div>
        </div>

        {/* Search pill + suggestions */}
        <div className="mt-5 rounded-[16px] bg-white/92 shadow-[0_8px_28px_rgba(16,24,40,.22)] p-2.5">
          <div className="flex items-center gap-2 rounded-[12px] bg-white px-3.5 py-2.5 shadow-inner">
            <input placeholder="Search for help" className="flex-1 text-[14px] leading-[20px] outline-none bg-transparent text-neutral-700" />
            <span className="inline-flex size-7 items-center justify-center rounded-[10px] bg-black/5">
              <ChevronRight className="size-4 rotate-90 text-neutral-600" />
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {[
              "How can I install the SmartAgents Slack App?",
              "How To Resolve Webhook Failures",
              "Step for Distinguishing Real vs ESP Bot Opens",
            ].map((t, i) => (
              <button
                key={i}
                className="w-full rounded-[12px] bg-white px-4 py-3 text-left shadow-[0_4px_14px_rgba(16,24,40,.08)] hover:shadow-[0_8px_18px_rgba(16,24,40,.12)]"
              >
                <div className="text-[14px] leading-[20px] text-neutral-900">{t}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Hero action buttons — brand purple */}
        <div className="mt-4 flex items-center gap-2">
          <button
            className="btn-brand hover:brightness-95"
            style={{ background: "#7C6BFF", boxShadow: "0 10px 24px rgba(124,107,255,.35)" }}
          >
            <ChevronRight className="size-4" />
            Get started
          </button>
          <button className="btn-ghost-white hover:bg-white/20" aria-label="Browse help">
            Browse help
          </button>
        </div>
      </div>

      {/* Partner promo */}
      <div className="mt-4 rounded-[16px] overflow-hidden shadow-[0_8px_24px_rgba(16,24,40,.10)]">
        <div className="h-28 bg-[linear-gradient(180deg,#101828_0%,#0b1220_100%)]" />
      </div>
    </div>
  );
}

/* News */
function NewsScreen() {
  return (
    <div className="px-4 py-3 space-y-3">
      {[1, 2, 3].map((k) => (
        <article key={k} className="rounded-[16px] bg-white shadow-[0_10px_24px_rgba(16,24,40,.10)] border border-black/5 overflow-hidden">
          <div className="h-32 bg-[linear-gradient(135deg,#0d1b3d_0%,#1c2b5a_100%)]" />
          <div className="px-4 py-3">
            <div className="text-[14px] leading-[20px] font-semibold">Full Mailbox Control with Admin Access</div>
            <p className="mt-1 text-[13px] leading-[18px] text-neutral-600">High-quality US-based IPs, pre-configured deliverability and more.</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/* Messages list + CTA */
function MessagesListScreen() {
  return (
    <div className="flex h-full flex-col">
      <div className="px-4 py-2 space-y-0.5">
        {[1, 2].map((k) => (
          <div key={k} className="py-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-8 items-center justify-center rounded-[10px] bg-[#efeaff] text-neutral-900">
                <Bot className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] leading-[18px] font-semibold">#{281357 - k}</div>
                <div className="truncate text-[12px] leading-[16px] text-neutral-600">Smart Bot · a day ago</div>
              </div>
              <ChevronRight className="size-4 text-neutral-400" />
            </div>
            <div className="mt-3 h-px bg-black/10" />
          </div>
        ))}
      </div>

      <div className="mt-auto px-4 pb-5 pt-2">
        <button
          className="btn-brand hover:brightness-95"
          style={{ background: "#7C6BFF", boxShadow: "0 10px 24px rgba(124,107,255,.35)" }}
        >
          <span className="text-[14px] leading-[20px]">Send us a message</span>
          <ChevronRight className="size-4 -rotate-90" />
        </button>
      </div>
    </div>
  );
}

/* Help */
function HelpScreen() {
  return (
    <div className="px-4 pb-4 pt-2">
      <div className="rounded-[14px] bg-black/5 p-2.5">
        <div className="flex items-center gap-2 rounded-[12px] bg-white px-3.5 py-2.5 shadow-inner">
          <input placeholder="Ask a question" className="flex-1 text-[14px] leading-[20px] outline-none bg-transparent text-neutral-700" />
          <span className="inline-flex size-7 items-center justify-center rounded-[10px] bg-black/5">
            <ChevronRight className="size-4 rotate-90 text-neutral-600" />
          </span>
        </div>
      </div>

      <div className="mt-3 space-y-1.5">
        {[
          "Setting Up Email Accounts",
          "Email Disconnection Errors",
          "Setting Up Email Infrastructure",
        ].map((t, i) => (
          <button key={i} className="flex w-full items-center justify-between rounded-[14px] bg-white px-4 py-3 text-left shadow-[0_6px_16px_rgba(16,24,40,.08)] border border-black/5">
            <div>
              <div className="text-[14px] leading-[20px] font-medium text-neutral-900">{t}</div>
              <div className="text-[12px] leading-[16px] text-neutral-600">Troubleshoot and resolve quickly.</div>
            </div>
            <ChevronRight className="size-4 text-neutral-400" />
          </button>
        ))}
      </div>
    </div>
  );
}
