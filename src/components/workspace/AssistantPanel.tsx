'use client';

import { useEffect, useRef, useState } from 'react';
import type { AgentMessage, SubstackPost } from '@/lib/types';
import type { Connections } from '@/lib/platforms';
import { Dots } from '@/components/ui';
import DraftCard from './DraftCard';


/** Renders the assistant's light Markdown (paragraphs, **bold**, - and 1. lists) as React elements, never as HTML. */
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong> : part,
  );
}

function Reply({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  return (
    <div className="space-y-3 text-[15px] leading-relaxed">
      {blocks.map((block, i) => {
        const lines = block.split('\n');
        const bullet = /^\s*[-*]\s+/;
        const numbered = /^\s*\d+[.)]\s+/;
        const items = lines.filter((l) => bullet.test(l) || numbered.test(l));
        if (items.length && items.length >= lines.length - 1) {
          const lead = items.length < lines.length ? lines[0] : null;
          const Tag = numbered.test(items[0]) ? 'ol' : 'ul';
          return (
            <div key={i}>
              {lead && <p>{inline(lead)}</p>}
              <Tag className={`${Tag === 'ol' ? 'list-decimal' : 'list-disc'} mt-1 space-y-1 pl-5 marker:text-muted`}>
                {items.map((l, j) => (
                  <li key={j}>{inline(l.replace(bullet, '').replace(numbered, ''))}</li>
                ))}
              </Tag>
            </div>
          );
        }
        return (
          <p key={i} className="whitespace-pre-wrap">
            {inline(block)}
          </p>
        );
      })}
    </div>
  );
}

const STARTERS = [
  { label: 'Plan a launch for this article', prompt: 'Create a promotion campaign for my selected article', needsArticle: true },
  { label: 'When should I post?', prompt: 'When should I post for maximum engagement?', needsArticle: false },
  { label: 'Match my writing voice', prompt: 'Analyze my writing style and voice', needsArticle: false },
  { label: 'Ideas from my recent articles', prompt: 'Give me content ideas based on my recent articles', needsArticle: false },
];

/**
 * The assistant, in a panel beside the workspace. It stays mounted while closed so the
 * conversation is kept, and it always works on the selected article.
 */
export default function AssistantPanel({
  open,
  onClose,
  post,
  connections,
}: {
  open: boolean;
  onClose: () => void;
  post: SubstackPost | null;
  connections: Connections;
}) {
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  async function send(text?: string) {
    const message = (text ?? input).trim();
    if (!message || loading) return;
    setInput('');
    setError(null);
    setLoading(true);
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'user', text: message, timestamp: Date.now() }]);
    try {
      const res = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, sessionId, context: { selectedPost: post ?? undefined } }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || data.error || 'The assistant didn’t reply.');
      setMessages((prev) => [...prev, data.message]);
      setSessionId(data.sessionId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The assistant didn’t reply.');
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  return (
    <>
      {open && <div aria-hidden="true" onClick={onClose} className="fixed inset-0 z-30 bg-black/50 xl:hidden" />}
      <aside
        aria-label="Assistant"
        className={`${open ? 'flex' : 'hidden'} fixed inset-y-0 right-0 z-40 w-full flex-col border-l border-rule bg-bg sm:w-[460px] sm:shadow-[-30px_0_80px_-30px_rgba(0,0,0,0.8)]`}
      >
        <header className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h2 className="text-[15px] font-semibold">Assistant</h2>
            <p className="truncate text-[13px] text-muted">{post ? `Working on “${post.title}”` : 'No article selected'}</p>
          </div>
          <button type="button" onClick={onClose} className="btn btn-sm btn-ghost">
            Close
          </button>
        </header>

        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-5">
          {messages.length === 0 && (
            <div>
              <p className="serif text-2xl font-medium leading-snug">What would you like help with?</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                The assistant can write drafts, plan a campaign, suggest posting times or describe your writing voice. Each message uses one from your plan.
              </p>
              <div className="mt-5 flex flex-col items-start gap-2">
                {STARTERS.filter((s) => post || !s.needsArticle).map((s) => (
                  <button key={s.label} type="button" onClick={() => send(s.prompt)} className="chip text-left">
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) =>
            m.role === 'user' ? (
              <div key={m.id} className="flex justify-end">
                <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-raised px-4 py-2.5 text-[15px] leading-relaxed">{m.text}</p>
              </div>
            ) : (
              <div key={m.id} className="space-y-3">
                <Reply text={m.text} />
                {m.generatedContent?.flatMap((gc) => gc.variants).map((v) => (
                  <DraftCard key={v.id} variant={v} connections={connections} />
                ))}
              </div>
            ),
          )}

          {loading && (
            <p className="text-sm text-muted">
              <Dots label="Thinking" />
            </p>
          )}
          {error && (
            <p role="alert" className="text-sm text-bad">
              {error}
            </p>
          )}
          <div ref={endRef} />
        </div>

        <form
          className="flex items-end gap-2 border-t border-rule p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:p-4"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label htmlFor="assistant-input" className="sr-only">
            Message the assistant
          </label>
          <textarea
            id="assistant-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            rows={1}
            placeholder="Ask about this article or your posts"
            className="field max-h-40 min-h-11 resize-none"
          />
          <button type="submit" disabled={!input.trim() || loading} className="btn btn-primary shrink-0">
            Send
          </button>
        </form>
      </aside>
    </>
  );
}
