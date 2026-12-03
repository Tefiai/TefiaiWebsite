import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, Mic, Square } from 'lucide-react';
import TefiLogo from '@/components/brand/TefiLogo';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref } from '@/lib/siteCopy';
import { Pill, track } from './kit';

/*
 * The hero chat — a no-account taste of Tefi. Replies are a curated set (there is no
 * anonymous AI endpoint yet); they stream in word by word after a typing indicator.
 * After LIMIT visitor messages the card invites them to sign up, as the spec describes.
 * Swap `replyFor` for a call to the real chat API when it exists.
 */
const LIMIT = 4;
const MAX_LEN = 500;
const CHIP_KEYS = ['trip', 'office', 'date', 'trend'];
const SPEECH_LANG = { en: 'en-US', es: 'es-ES', pt: 'pt-BR' };

let uid = 0;
const nextId = () => `m${++uid}`;

function replyFor(chat, text, chipIndex) {
  if (chipIndex != null) return chat.replies[CHIP_KEYS[chipIndex]];
  const q = text.toLowerCase();
  for (const [key, words] of Object.entries(chat.keywords)) {
    if (words.some((w) => q.includes(w))) return chat.replies[key];
  }
  return chat.replies.default;
}

const Avatar = () => (
  <span aria-hidden="true" className="shrink-0 w-[26px] h-[26px] rounded-full bg-white border border-[#E3E3E3] inline-flex items-center justify-center text-black">
    <TefiLogo variant="mark" title="" className="w-[15px] h-auto" />
  </span>
);

function Bubble({ m }) {
  if (m.role === 'user') {
    return (
      <div className="flex justify-end">
        <p className={`max-w-[85%] sm:max-w-[440px] bg-black text-white text-[14px] leading-[1.5] px-4 py-3 rounded-[12px] rounded-br-[4px] ${m.sending ? 'opacity-60' : ''}`}>{m.content}</p>
      </div>
    );
  }
  return (
    <div className="flex items-end gap-2.5">
      <Avatar />
      <div className="max-w-[85%] sm:max-w-[440px] bg-[#F3EFE9] text-black text-[14px] leading-[1.5] px-4 py-3 rounded-[16px] rounded-bl-[4px]">
        {m.typing ? (
          <span className="flex items-center gap-1 h-[21px]" aria-label="Tefi is typing">
            <span className="tefi-dot w-1.5 h-1.5 rounded-full bg-black/60" />
            <span className="tefi-dot w-1.5 h-1.5 rounded-full bg-black/60" />
            <span className="tefi-dot w-1.5 h-1.5 rounded-full bg-black/60" />
          </span>
        ) : m.content}
      </div>
    </div>
  );
}

export default function HeroChat() {
  const { lang } = useLang();
  const chat = useCopy(lang).chat;
  const seed = () => chat.sample.map((m) => ({ ...m, id: nextId() }));

  const [messages, setMessages] = useState(seed);
  const [usedChips, setUsedChips] = useState([]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(0);
  const [canSpeak, setCanSpeak] = useState(false);
  const [recording, setRecording] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const recRef = useRef(null);
  const timers = useRef([]);

  // New language → the sample conversation in that language.
  useEffect(() => {
    timers.current.forEach(clearTimeout); timers.current = [];
    setMessages(seed()); setUsedChips([]); setPending(false); setSent(0); setInput('');
     
  }, [lang]);

  useEffect(() => {
    setCanSpeak(typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition));
    return () => { timers.current.forEach(clearTimeout); try { recRef.current?.abort(); } catch { /* ignore */ } };
  }, []);

  // Keep the newest message in view — inside the card only, never scrolling the page.
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const limitReached = sent >= LIMIT;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.current.push(t); };

  const send = (raw, { chipIndex = null, source = 'typed' } = {}) => {
    const text = raw.trim().slice(0, MAX_LEN);
    if (!text || pending || limitReached) return;
    track('chat_message_sent', { source });
    const userId = nextId();
    const botId = nextId();
    const answer = replyFor(chat, text, chipIndex);
    setMessages((ms) => [...ms, { id: userId, role: 'user', content: text, sending: true }]);
    setInput('');
    setPending(true);
    setSent((n) => n + 1);
    if (chipIndex != null) setUsedChips((u) => [...u, chipIndex]);

    later(() => {
      setMessages((ms) => [...ms.map((m) => (m.id === userId ? { ...m, sending: false } : m)), { id: botId, role: 'assistant', content: '', typing: true }]);
    }, 350);
    // stream the reply word by word
    const words = answer.split(' ');
    const start = 1100;
    words.forEach((_, i) => {
      later(() => {
        setMessages((ms) => ms.map((m) => (m.id === botId ? { ...m, typing: false, content: words.slice(0, i + 1).join(' ') } : m)));
        if (i === words.length - 1) setPending(false);
      }, start + i * 38);
    });
  };

  const toggleMic = () => {
    if (recording) { try { recRef.current?.stop(); } catch { /* ignore */ } return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = SPEECH_LANG[lang] || 'en-US';
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    let finalText = '';
    rec.onresult = (e) => {
      let txt = '';
      for (let i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript;
      finalText = txt;
      setInput(txt);
    };
    rec.onerror = () => { setRecording(false); };
    rec.onend = () => {
      setRecording(false);
      if (finalText.trim()) send(finalText, { source: 'voice' });
    };
    recRef.current = rec;
    try { rec.start(); setRecording(true); } catch { setRecording(false); }
  };

  const chips = chat.chips.map((c, i) => ({ c, i })).filter(({ i }) => !usedChips.includes(i));
  const showSend = input.trim().length > 0 || !canSpeak;
  const disabled = pending || limitReached;

  return (
    <div className="w-full max-w-[680px] mx-auto text-left bg-[#FAFAF9] border border-[#E6E6E6] rounded-[24px] sm:rounded-[28px] p-4 sm:p-7 shadow-[0_30px_80px_-48px_rgba(0,0,0,0.35)]">
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label={chat.log}
        className="max-h-[360px] sm:max-h-[420px] overflow-y-auto overscroll-contain flex flex-col gap-3.5 pr-1 -mr-1"
      >
        {messages.map((m) => <Bubble key={m.id} m={m} />)}
      </div>

      {/* Suggestion chips — under the latest reply */}
      {!limitReached && chips.length > 0 && (
        <div className="mt-4 pl-[36px] flex gap-2 overflow-x-auto no-scrollbar sm:flex-wrap -mr-4 pr-4 sm:mr-0 sm:pr-0">
          {chips.map(({ c, i }) => (
            <button
              key={c}
              type="button"
              disabled={disabled}
              onClick={() => send(c, { chipIndex: i, source: 'chip' })}
              className="shrink-0 h-8 px-3.5 rounded-full bg-white border border-[#D6D6D6] text-[12.5px] text-black transition-colors duration-200 hover:border-black active:bg-[#F3EFE9] disabled:opacity-50 disabled:hover:border-[#D6D6D6]"
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {limitReached && !pending && (
        <div className="mt-5 rounded-[16px] bg-white border border-[#E3E3E3] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <p className="text-[14px] leading-[1.5] text-black flex-1">{chat.limit}</p>
          <Pill href={signupHref('hero-chat')} size="sm" onClick={() => track('cta_click', { location: 'hero-chat', label: 'signup' })}>{chat.limitCta}</Pill>
        </div>
      )}

      {/* Input — pill, 1.5px black border, mic (or send) inside on the right */}
      <form
        className="mt-5"
        onSubmit={(e) => { e.preventDefault(); send(input); }}
      >
        <div className={`relative flex items-center h-[54px] rounded-full bg-white border-[1.5px] border-black transition-shadow duration-200 focus-within:shadow-[0_0_0_3px_rgba(0,0,0,0.12)] ${limitReached ? 'opacity-50' : ''}`}>
          <label htmlFor="tefi-chat-input" className="sr-only">{chat.label}</label>
          <input
            id="tefi-chat-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, MAX_LEN))}
            placeholder={recording ? chat.listening : chat.placeholder}
            disabled={limitReached}
            maxLength={MAX_LEN}
            autoComplete="off"
            enterKeyHint="send"
            className="flex-1 min-w-0 h-full bg-transparent pl-6 pr-2 text-[14px] text-black placeholder:text-[#707070] outline-none focus-visible:outline-none rounded-full"
          />
          {input.length > MAX_LEN - 50 && (
            <span className="text-[11px] text-[#707070] tabular-nums pr-2" aria-live="polite">{MAX_LEN - input.length}</span>
          )}
          {showSend ? (
            <button
              type="submit"
              disabled={!input.trim() || disabled}
              aria-label={chat.send}
              className="mr-[6px] w-10 h-10 shrink-0 rounded-full bg-black text-white inline-flex items-center justify-center transition-[background-color,opacity] duration-200 hover:bg-[#262626] disabled:opacity-30"
            >
              <ArrowUp size={18} strokeWidth={1.8} />
            </button>
          ) : (
            <button
              type="button"
              onClick={toggleMic}
              disabled={disabled}
              aria-label={recording ? chat.stop : chat.mic}
              aria-pressed={recording}
              className={`mr-[6px] w-10 h-10 shrink-0 rounded-full bg-[#63252F] text-white inline-flex items-center justify-center transition-colors duration-200 hover:bg-[#511E27] disabled:opacity-40 ${recording ? 'tefi-pulse' : ''}`}
            >
              {recording ? <Square size={13} fill="currentColor" strokeWidth={0} /> : <Mic size={18} strokeWidth={1.7} />}
            </button>
          )}
        </div>
      </form>
      <p className="mt-3 text-center text-[12px] text-[#707070]">{chat.note}</p>
    </div>
  );
}
