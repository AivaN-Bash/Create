import { AlertTriangle, Check, KeyRound, Lock, Plus, RefreshCw, Search, Wrench } from 'lucide-react';
import { type FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Dictionary } from '../lib/i18n';
import type { EntryType, Locale, WikiEntry, WikiEntryPayload } from '../types/wiki';
import { AdminEntryForm } from './AdminEntryForm';

interface AdminStudioProps {
  entries: WikiEntry[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  locale: Locale;
  t: Dictionary;
  pin: string | null;
  isUnlocked: boolean;
  verifying: boolean;
  authError: string | null;
  onUnlock: (pin: string) => Promise<boolean>;
  onLock: () => void;
  onAuthError: (err: unknown) => boolean;
  onCreate: (payload: WikiEntryPayload, pin: string) => Promise<WikiEntry>;
  onUpdate: (id: number, payload: WikiEntryPayload, pin: string) => Promise<WikiEntry>;
  onDelete: (id: number, pin: string) => Promise<void>;
}

export function AdminStudio({
  entries,
  loading,
  error,
  onRetry,
  locale,
  t,
  pin,
  isUnlocked,
  verifying,
  authError,
  onUnlock,
  onLock,
  onAuthError,
  onCreate,
  onUpdate,
  onDelete,
}: AdminStudioProps) {
  const [pinInput, setPinInput] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [draftType, setDraftType] = useState<EntryType>('BLOCK');
  const [filterText, setFilterText] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const selectedEntry = useMemo(
    () => entries.find((e) => e.id === selectedId) ?? null,
    [entries, selectedId]
  );

  const filteredList = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (e) =>
        e.titleEn.toLowerCase().includes(q) ||
        e.titleTh.toLowerCase().includes(q) ||
        e.slug.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
    );
  }, [entries, filterText]);

  const handlePinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await onUnlock(pinInput);
    if (ok) {
      setPinInput('');
    }
  };

  if (!isUnlocked || !pin) {
    const displayedAuthError =
      authError === 'INVALID_PIN' ? t.admin.invalidPin : authError;

    return (
      <main className="blueprint-bg flex min-h-screen items-center justify-center px-4 pt-24 pb-16">
        <div className="chamfer-plate w-full max-w-md border border-[#D4A14B]/70 bg-[#1E1B18] p-7 shadow-[6px_6px_0_#F05A22]">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center bg-[#F05A22] text-[#141210]">
              <KeyRound className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-[#D4A14B] uppercase">
                {t.admin.title}
              </p>
              <h1 className="font-display text-4xl leading-none font-black text-[#F3EBDC] uppercase">
                {t.admin.pinTitle}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#AEA391]">{t.admin.pinDesc}</p>

          <form onSubmit={handlePinSubmit} className="mt-6 space-y-4">
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder={t.admin.pinPlaceholder}
              className="font-mono-tech w-full border border-[#332D26] bg-[#141210] px-4 py-3 text-lg tracking-[0.3em] text-[#F3EBDC] placeholder-[#AEA391]/50"
            />
            {displayedAuthError && (
              <p className="border border-[#E03A3A] bg-[#E03A3A]/15 px-3 py-2 text-xs font-bold text-[#F3EBDC]">
                {displayedAuthError}
              </p>
            )}
            <button
              type="submit"
              disabled={verifying}
              className="chamfer-plate-sm flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-[#F05A22] px-5 py-3 text-sm font-black tracking-widest text-[#141210] uppercase shadow-[4px_4px_0_#F3EBDC]"
            >
              {verifying ? t.admin.unlocking : t.admin.unlockBtn}
            </button>
          </form>

          {import.meta.env.DEV && (
            <p className="font-mono-tech mt-4 text-center text-xs text-[#D4A14B]/80">
              {t.admin.pinHint}
            </p>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="blueprint-bg min-h-screen px-4 pt-24 pb-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#332D26] pb-6">
          <div>
            <p className="font-mono-tech flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#D4A14B] uppercase">
              <Wrench className="h-3.5 w-3.5 text-[#F05A22]" />
              WORKSHOP CRUD // LIVE H2 DATABASE
            </p>
            <h1 className="font-display mt-1 text-5xl leading-none font-black text-[#F3EBDC] uppercase sm:text-6xl">
              {t.admin.title}
            </h1>
            <p className="mt-2 text-sm text-[#AEA391]">{t.admin.subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            {toast && (
              <span
                role="status"
                className="font-mono-tech inline-flex items-center gap-1.5 border border-[#5EB86E] bg-[#1E1B18] px-3 py-2 text-xs font-bold text-[#5EB86E]"
              >
                <Check className="h-4 w-4" />
                {toast}
              </span>
            )}
            <button
              type="button"
              onClick={onLock}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#D4A14B]/70 bg-[#1E1B18] px-4 py-2.5 text-xs font-bold tracking-wider text-[#D4A14B] uppercase hover:bg-[#D4A14B] hover:text-[#141210]"
            >
              <Lock className="h-3.5 w-3.5" />
              {t.admin.lockBtn}
            </button>
          </div>
        </div>

        {/* Flat 2-Zone Workbench */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="space-y-4 lg:col-span-4">
            <div className="grid grid-cols-3 gap-2.5">
              {(['BLOCK', 'FARM', 'BUILD'] as EntryType[]).map((entryType) => (
                <button
                  key={entryType}
                  type="button"
                  onClick={() => {
                    setSelectedId(null);
                    setDraftType(entryType);
                  }}
                  className={`chamfer-plate-sm flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-0.5 border px-2 py-2 text-xs font-black tracking-wider uppercase shadow-[4px_4px_0_#F3EBDC] transition-transform hover:-translate-y-0.5 ${
                    selectedId === null && draftType === entryType
                      ? 'border-[#F05A22] bg-[#F05A22] text-[#141210]'
                      : 'border-[#332D26] bg-[#1E1B18] text-[#F3EBDC] hover:border-[#F05A22]'
                  }`}
                >
                  <Plus className="h-4 w-4" />
                  <span>{t.types[entryType]}</span>
                </button>
              ))}
            </div>

            <div className="chamfer-plate border border-[#332D26] bg-[#1E1B18] p-4">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#D4A14B]" />
                <input
                  type="text"
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  placeholder={t.admin.searchPlaceholder}
                  className="w-full border border-[#332D26] bg-[#141210] py-2 pr-3 pl-9 text-sm text-[#F3EBDC]"
                />
              </div>

              <div className="mt-3 max-h-[58vh] space-y-1.5 overflow-y-auto pr-1">
                {error ? (
                  <div className="border border-[#E03A3A] bg-[#141210] p-4 text-center">
                    <AlertTriangle className="mx-auto h-5 w-5 text-[#E03A3A]" />
                    <p className="mt-2 text-xs font-bold text-[#F3EBDC]">{t.states.errorTitle}</p>
                    <p className="mt-1 text-[11px] text-[#AEA391]">{error}</p>
                    <button
                      type="button"
                      onClick={onRetry}
                      className="mt-3 inline-flex cursor-pointer items-center gap-1.5 bg-[#F05A22] px-3 py-1.5 text-[11px] font-black text-[#141210] uppercase"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      {t.states.retry}
                    </button>
                  </div>
                ) : loading ? (
                  <p className="font-mono-tech py-6 text-center text-xs text-[#D4A14B]">
                    {t.states.loadingTitle}
                  </p>
                ) : (
                  filteredList.map((item) => {
                    const isActive = selectedId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`flex w-full cursor-pointer items-center justify-between border px-3 py-2.5 text-left transition-colors ${
                          isActive
                            ? 'border-[#F05A22] bg-[#F05A22] text-[#141210]'
                            : 'border-[#332D26] bg-[#141210] text-[#F3EBDC] hover:border-[#D4A14B]'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <p className="truncate text-sm font-bold">
                            {locale === 'en' ? item.titleEn : item.titleTh}
                          </p>
                          <p
                            className={`font-mono-tech text-[10px] uppercase ${
                              isActive ? 'text-[#141210]/80' : 'text-[#AEA391]'
                            }`}
                          >
                            {t.categories[item.category]}
                          </p>
                        </div>
                        <span
                          className={`font-mono-tech shrink-0 text-[11px] font-bold ${
                            isActive ? 'text-[#141210]' : 'text-[#D4A14B]'
                          }`}
                        >
                          #{String(item.sortOrder).padStart(2, '0')}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </aside>

          <section className="lg:col-span-8">
            <AdminEntryForm
              key={selectedEntry ? `edit-${selectedEntry.id}` : `new-${draftType}`}
              initialEntry={selectedEntry}
              draftType={draftType}
              pin={pin}
              locale={locale}
              t={t}
              onAuthError={onAuthError}
              onSave={async (payload, editingId) => {
                if (editingId !== null) {
                  const updated = await onUpdate(editingId, payload, pin);
                  setSelectedId(updated.id);
                } else {
                  const created = await onCreate(payload, pin);
                  setSelectedId(created.id);
                }
                showToast(t.admin.savedToast);
              }}
              onDelete={async (id) => {
                await onDelete(id, pin);
                setSelectedId(null);
                showToast(t.admin.deletedToast);
              }}
            />
          </section>
        </div>
      </div>
    </main>
  );
}
