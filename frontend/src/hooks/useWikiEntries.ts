import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  createEntry,
  deleteEntry,
  fetchEntries,
  updateEntry,
} from '../lib/api';
import type { EntryCategory, WikiEntry, WikiEntryPayload } from '../types/wiki';

function sortEntries(items: WikiEntry[]): WikiEntry[] {
  return [...items].sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
}

export function useWikiEntries() {
  const [entries, setEntries] = useState<WikiEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<EntryCategory | 'ALL'>('ALL');
  const [reloadToken, setReloadToken] = useState<number>(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchEntries(undefined, controller.signal)
      .then((data) => {
        setEntries(sortEntries(data));
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'Failed to load wiki entries';
        setError(message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [reloadToken]);

  const retry = useCallback(() => {
    setReloadToken((n) => n + 1);
  }, []);

  const blockEntries = useMemo(
    () => entries.filter((e) => e.type === 'BLOCK'),
    [entries]
  );

  const farmEntries = useMemo(
    () => entries.filter((e) => e.type === 'FARM'),
    [entries]
  );

  const buildEntries = useMemo(
    () => entries.filter((e) => e.type === 'BUILD'),
    [entries]
  );

  const filteredBlocks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blockEntries.filter((entry) => {
      if (activeCategory !== 'ALL' && entry.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        entry.titleEn.toLowerCase().includes(q) ||
        entry.titleTh.toLowerCase().includes(q) ||
        entry.taglineEn.toLowerCase().includes(q) ||
        entry.taglineTh.toLowerCase().includes(q) ||
        entry.eli5En.toLowerCase().includes(q) ||
        entry.eli5Th.toLowerCase().includes(q) ||
        entry.slug.toLowerCase().includes(q)
      );
    });
  }, [blockEntries, activeCategory, searchQuery]);

  const addEntry = useCallback(async (payload: WikiEntryPayload, pin: string) => {
    const created = await createEntry(payload, pin);
    setEntries((prev) => sortEntries([...prev, created]));
    return created;
  }, []);

  const saveEntry = useCallback(async (id: number, payload: WikiEntryPayload, pin: string) => {
    const updated = await updateEntry(id, payload, pin);
    setEntries((prev) => sortEntries(prev.map((item) => (item.id === id ? updated : item))));
    return updated;
  }, []);

  const removeEntry = useCallback(async (id: number, pin: string) => {
    await deleteEntry(id, pin);
    setEntries((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    entries,
    blockEntries,
    farmEntries,
    buildEntries,
    filteredBlocks,
    loading,
    error,
    retry,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    addEntry,
    saveEntry,
    removeEntry,
  };
}
