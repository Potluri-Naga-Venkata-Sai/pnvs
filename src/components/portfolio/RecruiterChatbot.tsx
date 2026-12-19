import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  INITIAL_SUGGESTIONS,
  type BotLink,
} from "./recruiterKnowledge";
import {
  askPortfolioAssistant,
  isGeminiEnabled,
  type ConversationTurn,
} from "./geminiAssistant";
import {
  isSpeechSupported,
  speakWithFallback,
  startRecording,
  stopSpeaking,
} from "./VoiceHandler";
import { executePortfolioAction } from "./portfolioControl";

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
  links?: BotLink[];
  suggestions?: string[];
};

const WELCOME_MESSAGE: ChatMessage = {
  id: 0,
  role: "assistant",
  text: "Hi recruiter! Ask me anything about Sai's robotics work, AI/ML projects, skills, certifications, experience, or resumes. You can type or tap the mic to ask by voice.",
  suggestions: INITIAL_SUGGESTIONS,
};

const RecruiterChatbot = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<number | null>(null);
  const [listening, setListening] = useState(false);

  const nextIdRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const listenerRef = useRef<{ stop: () => void } | null>(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      listenerRef.current?.stop();
      stopSpeaking();
    };
  }, []);

  const speakMessage = (msgId: number, text: string) => {
    if (speakingMsgId === msgId) {
      stopSpeaking();
      setSpeakingMsgId(null);
      return;
    }
    setSpeakingMsgId(msgId);
    speakWithFallback(text, () => {
      setSpeakingMsgId((prev) => (prev === msgId ? null : prev));
    });
  };

  const handleSend = async (rawText: string, forceSpeak = false) => {
    const text = rawText.trim();
    if (!text || isTyping) return;

    stopSpeaking();
    setSpeakingMsgId(null);

    const history: ConversationTurn[] = messages
      .filter((m) => m.id !== 0)
      .map((m) => ({ role: m.role, text: m.text }));

    const userMsg: ChatMessage = {
      id: nextIdRef.current++,
      role: "user",
      text,
    };

    const reqId = ++requestIdRef.current;
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const reply = await askPortfolioAssistant(text, history);
    if (reqId !== requestIdRef.current) return;

    executePortfolioAction(reply.action);
    const botId = nextIdRef.current++;
    const botMsg: ChatMessage = {
      id: botId,
      role: "assistant",
      text: reply.text,
      links: reply.links,
      suggestions: reply.suggestions,
    };
    setMessages((prev) => [...prev, botMsg]);
    setIsTyping(false);

    if (voiceEnabled || forceSpeak) {
      setSpeakingMsgId(botId);
      speakWithFallback(reply.text, () => {
        setSpeakingMsgId((prev) => (prev === botId ? null : prev));
      });
    }
  };

  const handleToggleVoiceInput = () => {
    if (listening) {
      listenerRef.current?.stop();
      listenerRef.current = null;
      setListening(false);
      return;
    }
    stopSpeaking();
    setSpeakingMsgId(null);
    const handle = startRecording(
      (transcript) => {
        setListening(false);
        listenerRef.current = null;
        if (transcript.trim()) {
          handleSend(transcript, true);
        }
      },
      () => {
        setListening(false);
        listenerRef.current = null;
      }
    );
    if (handle) {
      listenerRef.current = handle;
      setListening(true);
    }
  };

  const handleToggleAutoSpeak = () => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stopSpeaking();
        setSpeakingMsgId(null);
      }
      return next;
    });
  };

  const handleReset = () => {
    requestIdRef.current += 1;
    listenerRef.current?.stop();
    listenerRef.current = null;
    setListening(false);
    stopSpeaking();
    setSpeakingMsgId(null);
    setIsTyping(false);
    setMessages([WELCOME_MESSAGE]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <div className="glass rounded-2xl shadow-sm overflow-hidden flex flex-col flex-1 min-h-[300px]">
      {/* Header */}
      <div className="px-3.5 py-3 border-b border-border/60 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
            <Bot size={15} className="text-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-foreground leading-tight truncate">
              Ask about Sai
            </p>
            <p className="text-[10px] font-mono text-primary flex items-center gap-1 leading-tight">
              <span className="h-1.5 w-1.5 rounded-full bg-primary inline-block" />
              {speakingMsgId !== null
                ? "Speaking..."
                : listening
                  ? "Listening..."
                  : isGeminiEnabled()
                    ? "Gemini AI Bot"
                    : "Recruiter Bot"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleToggleAutoSpeak}
            aria-pressed={voiceEnabled}
            title={voiceEnabled ? "Auto-speak replies: ON" : "Auto-speak replies: OFF"}
            aria-label={voiceEnabled ? "Disable auto-speak replies" : "Enable auto-speak replies"}
            className={`p-1.5 rounded-md transition-colors ${
              voiceEnabled
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:text-primary hover:bg-secondary/60"
            }`}
          >
            {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Reset chat"
            aria-label="Reset chat"
            className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-secondary/60 transition-colors"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto terminal-scrollbar px-3 py-3 flex flex-col gap-2.5"
      >
        {messages.map((msg, idx) => {
          const isLast = idx === messages.length - 1;
          if (msg.role === "user") {
            return (
              <div
                key={msg.id}
                className="self-end max-w-[88%] rounded-xl rounded-br-sm bg-primary/15 border border-primary/30 px-3 py-2 text-xs text-foreground leading-relaxed"
              >
                {msg.text}
              </div>
            );
          }

          const isSpeakingThis = speakingMsgId === msg.id;

          return (
            <div key={msg.id} className="self-start max-w-[95%] flex flex-col gap-1.5">
              <div className="rounded-xl rounded-bl-sm bg-secondary/70 border border-border/70 px-3 py-2 text-xs text-foreground/90 leading-relaxed whitespace-pre-line">
                {msg.text}
                <div className="flex flex-wrap items-center justify-between gap-1.5 mt-2 pt-1.5 border-t border-border/50">
                  <div className="flex flex-wrap gap-1">
                    {msg.links?.map((link) => {
                      const isExternal = link.href.startsWith("http");
                      return (
                        <a
                          key={link.label}
                          href={link.href}
                          download={link.download}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center px-2 py-0.5 rounded bg-primary/10 border border-primary/30 text-[10px] font-medium text-primary hover:bg-primary/20 transition-colors"
                        >
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakMessage(msg.id, msg.text)}
                    aria-label={isSpeakingThis ? "Stop speaking" : "Listen to this answer"}
                    title={isSpeakingThis ? "Stop speaking" : "Listen"}
                    className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      isSpeakingThis
                        ? "bg-primary/20 text-primary"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {isSpeakingThis ? <VolumeX size={11} /> : <Volume2 size={11} />}
                    <span>{isSpeakingThis ? "Stop" : "Speak"}</span>
                  </button>
                </div>
              </div>

              {isLast && !isTyping && msg.suggestions && msg.suggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {msg.suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleSend(s)}
                      className="px-2.5 py-1 rounded-full border border-border bg-card/60 hover:border-primary/40 hover:text-primary text-[11px] text-muted-foreground transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="self-start rounded-xl rounded-bl-sm bg-secondary/70 border border-border/70 px-3 py-2.5 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-primary/70 animate-bounce [animation-delay:0ms]" />
            <span className="h-1.5 w-1.5 rounded-full bg-primary/70 animate-bounce [animation-delay:120ms]" />
            <span className="h-1.5 w-1.5 rounded-full bg-primary/70 animate-bounce [animation-delay:240ms]" />
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="p-2.5 border-t border-border/60 flex items-center gap-1.5 shrink-0"
      >
        {isSpeechSupported() && (
          <button
            type="button"
            onClick={handleToggleVoiceInput}
            aria-label={listening ? "Stop voice input" : "Ask by voice"}
            title={listening ? "Stop listening" : "Ask by voice"}
            className={`p-2 rounded-lg border transition-colors shrink-0 ${
              listening
                ? "border-red-500/40 bg-red-500/15 text-red-400"
                : "border-border bg-secondary/60 text-muted-foreground hover:text-primary hover:border-primary/40"
            }`}
          >
            {listening ? <MicOff size={14} /> : <Mic size={14} />}
          </button>
        )}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Sai..."
          aria-label="Ask the recruiter bot about Naga Venkata Sai"
          className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-secondary/60 border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          aria-label="Send message"
          className="p-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-40 shrink-0"
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  );
};

export default RecruiterChatbot;
