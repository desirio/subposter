'use client';

import { useCallback, useEffect, useState } from 'react';
import type { SubstackPost } from '@/lib/types';
import { toConnections, type Connections } from '@/lib/platforms';
import AppShell from '@/components/AppShell';
import ArticleList from './ArticleList';
import ArticleSheet from './ArticleSheet';
import DraftsPanel, { DEFAULT_OPTIONS, type ArticleDrafts, type DraftOptions, type Usage } from './DraftsPanel';
import AssistantPanel from './AssistantPanel';

const NONE: Connections = { x: false, threads: false, linkedin: false };

/**
 * The main screen. Articles from the saved feed on the left; the selected article and
 * the drafts written from it on the right; the assistant in a panel on demand.
 * On phones the list and the article are two views with a back button.
 */
export default function Workspace({ initialFeedUrl, initialUsage }: { initialFeedUrl: string | null; initialUsage: Usage }) {
  const [feedUrl, setFeedUrl] = useState(initialFeedUrl);
  const [posts, setPosts] = useState<SubstackPost[]>([]);
  const [loadingFeed, setLoadingFeed] = useState(!!initialFeedUrl);
  const [feedError, setFeedError] = useState<string | null>(null);
  const [selected, setSelected] = useState<SubstackPost | null>(null);
  const [drafts, setDrafts] = useState<Record<string, ArticleDrafts>>({});
  const [usage, setUsage] = useState(initialUsage);
  const [connections, setConnections] = useState<Connections>(NONE);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const loadFeed = useCallback(async (url: string) => {
    setLoadingFeed(true);
    setFeedError(null);
    try {
      const res = await fetch(`/api/substack?url=${encodeURIComponent(url)}`);
      const data = await res.json().catch(() => null);
      if (!res.ok || !data) throw new Error(data?.error || (res.status === 504 ? 'The feed took too long to respond.' : 'The feed couldn’t be loaded.'));
      setPosts(data.posts ?? []);
      return true;
    } catch (err) {
      setFeedError(err instanceof Error ? err.message : 'The feed couldn’t be loaded.');
      return false;
    } finally {
      setLoadingFeed(false);
    }
  }, []);

  useEffect(() => {
    if (initialFeedUrl) loadFeed(initialFeedUrl);
    fetch('/api/connections')
      .then((r) => r.json())
      .then((d) => setConnections(toConnections(d.connections ?? [])))
      .catch(() => {});
  }, [initialFeedUrl, loadFeed]);

  async function addFeed(url: string) {
    setFeedUrl(url);
    const ok = await loadFeed(url);
    if (!ok) {
      setFeedUrl(null);
      return;
    }
    await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ substack_url: url }),
    }).catch(() => {});
  }

  const current: ArticleDrafts | null = selected
    ? drafts[selected.id] ?? { options: DEFAULT_OPTIONS, variants: [], run: 0, loading: false, error: null }
    : null;

  const patch = (id: string, change: Partial<ArticleDrafts>) =>
    setDrafts((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? { options: DEFAULT_OPTIONS, variants: [], run: 0, loading: false, error: null }), ...change },
    }));

  async function writeDrafts() {
    if (!selected || !current) return;
    const id = selected.id;
    patch(id, { loading: true, error: null });
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ post: selected, ...current.options }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.used !== undefined) setUsage({ used: data.used, limit: data.limit });
        throw new Error(data.message || data.error || 'The drafts couldn’t be written.');
      }
      patch(id, { variants: data.variants ?? [], run: current.run + 1, loading: false });
      setUsage((u) => ({ ...u, used: u.used + 1 }));
    } catch (err) {
      patch(id, { loading: false, error: err instanceof Error ? err.message : 'The drafts couldn’t be written.' });
    }
  }

  const select = (post: SubstackPost) => {
    setSelected(post);
    window.scrollTo({ top: 0 });
  };

  const assistantButton = (
    <button type="button" onClick={() => setAssistantOpen(true)} aria-expanded={assistantOpen} className="btn btn-sm btn-secondary">
      Ask the assistant
    </button>
  );

  return (
    <AppShell wide>
      <div className="mx-auto grid w-full max-w-[1600px] flex-1 lg:h-[calc(100dvh-65px)] lg:min-h-0 lg:flex-none lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* Articles */}
        <aside className={`${selected ? 'hidden lg:block' : 'block'} border-rule lg:overflow-y-auto lg:border-r`} aria-label="Articles">
          <ArticleList
            feedUrl={feedUrl}
            posts={posts}
            loading={loadingFeed}
            error={feedError}
            selectedId={selected?.id ?? null}
            onSelect={select}
            onAddFeed={addFeed}
            onReload={() => feedUrl && loadFeed(feedUrl)}
          />
        </aside>

        {/* Selected article and its drafts */}
        <main className={`${selected ? 'block' : 'hidden lg:block'} min-w-0 lg:overflow-y-auto`}>
          {selected && current ? (
            <div className="px-4 py-4 sm:px-6 sm:py-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <button type="button" onClick={() => setSelected(null)} className="btn btn-sm btn-ghost -ml-3 lg:invisible">
                  ← Articles
                </button>
                {assistantButton}
              </div>
              <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
                <div>
                  <ArticleSheet post={selected} />
                </div>
                <DraftsPanel
                  drafts={current}
                  usage={usage}
                  connections={connections}
                  onOptions={(options: DraftOptions) => patch(selected.id, { options })}
                  onWrite={writeDrafts}
                />
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center px-6 py-24 text-center">
              <p className="serif text-3xl font-medium">Pick an article</p>
              <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">
                Choose one from the list to read it here and write posts from it for X, Threads and LinkedIn.
              </p>
              <div className="mt-6">{assistantButton}</div>
            </div>
          )}
        </main>
      </div>

      <AssistantPanel open={assistantOpen} onClose={() => setAssistantOpen(false)} post={selected} connections={connections} />
    </AppShell>
  );
}
