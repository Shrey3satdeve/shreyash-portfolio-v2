import { useEffect, useRef, useState } from "react";
import { ArrowUp, Mail, Sparkles, X } from "lucide-react";

type Turn = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = ["What can you build for me?", "Tell me about the Medz project", "Do you add AI to existing apps?", "Kya aap mera app bana sakte ho?"];

const GREETING: Turn = {
    role: "assistant",
    content: "Hi! I'm Shreyash's AI assistant. Ask me about his projects, skills or how he can help with your idea.",
};

/** Opens the visitor's mail app with the address already shown in the Contact section. */
function emailShreyash(summary: string) {
    const link = document.querySelector<HTMLAnchorElement>('footer a[href^="mailto:"]');
    if (!link) return;
    const address = link.href.replace(/^mailto:/, "").split("?")[0];
    const body = encodeURIComponent(`Hi Shreyash,\n\n${summary}\n\n`);
    window.location.href = `mailto:${address}?subject=${encodeURIComponent("Project enquiry")}&body=${body}`;
}

export default function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [turns, setTurns] = useState<Turn[]>([GREETING]);
    const [input, setInput] = useState("");
    const [busy, setBusy] = useState(false);
    const [offline, setOffline] = useState(false);
    const listRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const abortRef = useRef<AbortController | null>(null);

    useEffect(() => {
        listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
    }, [turns]);

    useEffect(() => {
        if (open) setTimeout(() => inputRef.current?.focus(), 250);
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    useEffect(() => () => abortRef.current?.abort(), []);

    const send = async (text: string) => {
        const question = text.trim();
        if (!question || busy) return;
        setInput("");
        const history: Turn[] = [...turns, { role: "user", content: question }];
        setTurns([...history, { role: "assistant", content: "" }]);
        setBusy(true);

        const controller = new AbortController();
        abortRef.current = controller;
        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "content-type": "application/json" },
                // the greeting is UI only; the server expects the chat to start with the visitor
                body: JSON.stringify({ messages: history.slice(1) }),
                signal: controller.signal,
            });
            if (!res.ok || !res.body) {
                if (res.status === 503 || res.status === 404) setOffline(true);
                throw new Error(String(res.status));
            }
            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let answer = "";
            for (;;) {
                const { done, value } = await reader.read();
                if (done) break;
                answer += decoder.decode(value, { stream: true });
                setTurns([...history, { role: "assistant", content: answer }]);
            }
        } catch (err) {
            if ((err as Error).name === "AbortError") return;
            setTurns([
                ...history,
                {
                    role: "assistant",
                    content: "The AI assistant is resting right now. You can reach Shreyash directly with the button below.",
                },
            ]);
            setOffline(true);
        } finally {
            setBusy(false);
        }
    };

    const lastQuestion = [...turns].reverse().find((t) => t.role === "user")?.content ?? "";

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="ai-chat"
                className={`chat-fab interactable fixed bottom-5 right-5 md:bottom-8 md:right-8 z-[1500] flex items-center gap-2 rounded-full bg-white text-black font-semibold shadow-[0_10px_40px_rgba(255,255,255,0.15)] px-5 py-3.5 transition-transform duration-300 hover:-translate-y-0.5 ${open ? "scale-90" : ""}`}
            >
                {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Sparkles className="w-5 h-5" aria-hidden="true" />}
                <span className="hidden sm:inline">{open ? "Close" : "Ask AI about me"}</span>
                <span className="sr-only sm:hidden">{open ? "Close chat" : "Ask AI about Shreyash"}</span>
            </button>

            <section
                id="ai-chat"
                role="dialog"
                aria-label="Ask AI about Shreyash"
                className={`fixed z-[1500] bottom-24 right-4 left-4 sm:left-auto sm:right-8 md:bottom-28 sm:w-[400px] h-[min(560px,70vh)] flex flex-col rounded-3xl border border-white/10 bg-[#0c0c0c] text-white shadow-2xl overflow-hidden origin-bottom-right transition-[opacity,transform] duration-300 ease-out ${
                    open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-90 translate-y-4 pointer-events-none"
                }`}
            >
                <header className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                    </span>
                    <div>
                        <p className="font-semibold leading-tight">Ask AI about Shreyash</p>
                        <p className="text-xs text-gray-500">Answers are AI-generated. Powered by Claude.</p>
                    </div>
                </header>

                <div ref={listRef} data-lenis-prevent className="flex-1 overflow-y-auto px-5 py-4 space-y-3" aria-live="polite">
                    {turns.map((t, i) => (
                        <div key={i} className={`flex ${t.role === "user" ? "justify-end" : "justify-start"}`}>
                            <p
                                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[0.95rem] leading-relaxed ${
                                    t.role === "user" ? "bg-white text-black rounded-br-md" : "bg-white/[0.07] text-gray-100 rounded-bl-md"
                                }`}
                            >
                                {t.content || (
                                    <span className="inline-flex gap-1 py-1" aria-label="Typing">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" />
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:120ms]" />
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:240ms]" />
                                    </span>
                                )}
                            </p>
                        </div>
                    ))}

                    {turns.length === 1 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                            {SUGGESTIONS.map((s) => (
                                <button key={s} type="button" onClick={() => send(s)} className="interactable text-sm rounded-full border border-white/15 px-3.5 py-1.5 text-gray-300 hover:border-white hover:text-white transition-colors">
                                    {s}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {(offline || turns.length > 3) && (
                    <button
                        type="button"
                        onClick={() => emailShreyash(lastQuestion ? `I was asking your AI assistant: "${lastQuestion}"` : "")}
                        className="interactable mx-5 mb-2 inline-flex items-center justify-center gap-2 rounded-full border border-white/20 py-2 text-sm hover:bg-white hover:text-black transition-colors"
                    >
                        <Mail className="w-4 h-4" aria-hidden="true" /> Email Shreyash about this
                    </button>
                )}

                <form
                    className="flex items-center gap-2 p-3 border-t border-white/10"
                    onSubmit={(e) => {
                        e.preventDefault();
                        send(input);
                    }}
                >
                    <label htmlFor="ai-chat-input" className="sr-only">Your question</label>
                    <input
                        id="ai-chat-input"
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        maxLength={800}
                        placeholder="Ask anything…"
                        autoComplete="off"
                        className="flex-1 bg-white/[0.06] rounded-full px-4 py-3 text-sm outline-none focus:bg-white/10 placeholder:text-gray-500"
                    />
                    <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="interactable w-11 h-11 shrink-0 rounded-full bg-white text-black flex items-center justify-center disabled:opacity-40 transition-opacity">
                        <ArrowUp className="w-5 h-5" aria-hidden="true" />
                    </button>
                </form>
            </section>
        </>
    );
}
