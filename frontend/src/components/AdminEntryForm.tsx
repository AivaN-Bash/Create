import { Save, Trash2 } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { ApiError, uploadMedia } from '../lib/api';
import type { Dictionary } from '../lib/i18n';
import type {
  AccentTone,
  EntryCategory,
  EntryType,
  IngredientItem,
  Locale,
  StepItem,
  WikiEntry,
  WikiEntryPayload,
} from '../types/wiki';
import { AdminListEditors } from './AdminListEditors';
import { AdminMediaField } from './AdminMediaField';
import { ContraptionDiagram } from './ContraptionDiagram';

interface AdminEntryFormProps {
  initialEntry: WikiEntry | null;
  draftType: EntryType;
  pin: string;
  locale: Locale;
  t: Dictionary;
  onSave: (payload: WikiEntryPayload, editingId: number | null) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  onAuthError: (err: unknown) => boolean;
}

const CATEGORIES_BY_TYPE: Record<EntryType, EntryCategory[]> = {
  BLOCK: ['FLIGHT', 'PHYSICS', 'SENSORS', 'OFFROAD'],
  FARM: ['STARTER_FARM'],
  BUILD: ['STARTER_BUILD'],
};

const ACCENT_TONES: Array<{ value: AccentTone; swatch: string }> = [
  { value: 'brass', swatch: '#E6B84C' },
  { value: 'copper', swatch: '#58B8B0' },
  { value: 'emerald', swatch: '#5CC47E' },
  { value: 'amber', swatch: '#E6963B' },
  { value: 'slate', swatch: '#9AA5B4' },
];

function defaultCategoryForType(type: EntryType): EntryCategory {
  return CATEGORIES_BY_TYPE[type][0];
}

function defaultVisualKeyForType(type: EntryType): string {
  if (type === 'FARM') return 'ez-iron-farm';
  if (type === 'BUILD') return 'basic-airship-build';
  return 'propeller-bearing';
}

function defaultAccentForCategory(cat: EntryCategory): AccentTone {
  switch (cat) {
    case 'FLIGHT':
    case 'SENSORS':
      return 'copper';
    case 'PHYSICS':
    case 'STARTER_BUILD':
      return 'brass';
    case 'OFFROAD':
      return 'amber';
    case 'STARTER_FARM':
      return 'emerald';
  }
}

export function AdminEntryForm({
  initialEntry,
  draftType,
  pin,
  locale,
  t,
  onSave,
  onDelete,
  onAuthError,
}: AdminEntryFormProps) {
  const initialType = initialEntry?.type ?? draftType;
  const initialCategory = initialEntry?.category ?? defaultCategoryForType(initialType);

  const [type, setType] = useState<EntryType>(initialType);
  const [category, setCategory] = useState<EntryCategory>(initialCategory);
  const [accentTone, setAccentTone] = useState<string>(
    initialEntry?.accentTone ?? defaultAccentForCategory(initialCategory)
  );
  const [slug, setSlug] = useState(initialEntry?.slug ?? '');
  const [titleEn, setTitleEn] = useState(initialEntry?.titleEn ?? '');
  const [titleTh, setTitleTh] = useState(initialEntry?.titleTh ?? '');
  const [taglineEn, setTaglineEn] = useState(initialEntry?.taglineEn ?? '');
  const [taglineTh, setTaglineTh] = useState(initialEntry?.taglineTh ?? '');
  const [eli5En, setEli5En] = useState(initialEntry?.eli5En ?? '');
  const [eli5Th, setEli5Th] = useState(initialEntry?.eli5Th ?? '');
  const [funFactEn, setFunFactEn] = useState(initialEntry?.funFactEn ?? '');
  const [funFactTh, setFunFactTh] = useState(initialEntry?.funFactTh ?? '');
  const [steps, setSteps] = useState<StepItem[]>(
    initialEntry?.steps.length
      ? initialEntry.steps
      : [{ en: 'Place the block on your contraption.', th: 'วางบล็อกลงบนยานพาหนะของคุณ' }]
  );
  const [ingredients, setIngredients] = useState<IngredientItem[]>(
    initialEntry?.ingredients.length
      ? initialEntry.ingredients
      : [{ nameEn: 'Brass Casing', nameTh: 'โครงทองเหลือง', qty: '1x' }]
  );
  const [mediaUrl, setMediaUrl] = useState(initialEntry?.mediaUrl ?? '');
  const [visualKey, setVisualKey] = useState(
    initialEntry?.visualKey ?? defaultVisualKeyForType(initialType)
  );
  const [sortOrderInput, setSortOrderInput] = useState<string>(
    String(initialEntry?.sortOrder ?? 41)
  );

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const busy = saving || uploading || deleting;

  const handleTypeSelect = (nextType: EntryType) => {
    setType(nextType);
    if (!CATEGORIES_BY_TYPE[nextType].includes(category)) {
      const nextCat = defaultCategoryForType(nextType);
      setCategory(nextCat);
      if (!initialEntry) {
        setAccentTone(defaultAccentForCategory(nextCat));
      }
    }
  };

  const handleFileUpload = async (file: File) => {
    if (busy) return;
    setUploading(true);
    setFormError(null);
    try {
      const result = await uploadMedia(file, pin);
      setMediaUrl(result.url);
    } catch (err) {
      if (onAuthError(err)) return;
      setFormError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteClick = async () => {
    if (!initialEntry || busy) return;
    setDeleting(true);
    setFormError(null);
    try {
      await onDelete(initialEntry.id);
    } catch (err) {
      if (onAuthError(err)) return;
      setFormError(err instanceof Error ? err.message : 'Could not delete entry');
      setConfirmDelete(false);
    } finally {
      setDeleting(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setFormError(null);

    const parsedOrder = Number.parseInt(sortOrderInput.trim(), 10);
    const cleanedSteps = steps.filter((s) => s.en.trim() || s.th.trim());
    const cleanedIngredients = ingredients.filter(
      (i) => i.nameEn.trim() || i.nameTh.trim()
    );

    const payload: WikiEntryPayload = {
      slug: slug.trim() || undefined,
      type,
      category,
      titleEn: titleEn.trim(),
      titleTh: titleTh.trim(),
      taglineEn: taglineEn.trim(),
      taglineTh: taglineTh.trim(),
      eli5En: eli5En.trim(),
      eli5Th: eli5Th.trim(),
      funFactEn: funFactEn.trim() || null,
      funFactTh: funFactTh.trim() || null,
      steps: cleanedSteps.map((s) => ({
        en: s.en.trim() || s.th.trim(),
        th: s.th.trim() || s.en.trim(),
      })),
      ingredients: cleanedIngredients.map((i) => ({
        nameEn: i.nameEn.trim() || i.nameTh.trim(),
        nameTh: i.nameTh.trim() || i.nameEn.trim(),
        qty: i.qty.trim() || '1x',
      })),
      mediaUrl: mediaUrl.trim() || null,
      visualKey: visualKey.trim() || defaultVisualKeyForType(type),
      accentTone: accentTone || defaultAccentForCategory(category),
      sortOrder: Number.isFinite(parsedOrder) ? parsedOrder : 50,
    };

    setSaving(true);
    try {
      await onSave(payload, initialEntry?.id ?? null);
    } catch (err) {
      if (onAuthError(err)) return;
      if (err instanceof ApiError && err.fields) {
        const fieldSummary = Object.entries(err.fields)
          .map(([k, v]) => `${k}: ${v}`)
          .join(' · ');
        setFormError(`${err.message} (${fieldSummary})`);
      } else {
        setFormError(err instanceof Error ? err.message : 'Could not save entry');
      }
    } finally {
      setSaving(false);
    }
  };

  const previewTitle =
    locale === 'en'
      ? titleEn.trim() || 'Untitled Contraption'
      : titleTh.trim() || titleEn.trim() || 'รายการใหม่';
  const previewTagline =
    locale === 'en'
      ? taglineEn.trim() || 'Short playful ELI5 hook appears here...'
      : taglineTh.trim() || taglineEn.trim() || 'คำโปรยสั้นๆ จะแสดงตรงนี้...';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="chamfer-plate border border-[#2B3544] bg-[#181E27] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2B3544] pb-4">
          <div>
            <p className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-[#58B8B0] uppercase">
              {initialEntry ? initialEntry.slug : t.types[type]}
            </p>
            <h2 className="font-display text-4xl font-black text-[#EFECE4] uppercase">
              {initialEntry ? t.admin.editHeading : t.admin.createHeading}
            </h2>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="chamfer-plate-sm inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[#E6B84C] px-5 py-2.5 text-xs font-black tracking-widest text-[#11151B] uppercase shadow-[4px_4px_0_#9C7522] transition-all hover:-translate-y-0.5 hover:bg-[#F5CE6E] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? t.admin.saving : t.admin.saveBtn}
          </button>
        </div>

        {formError && (
          <div className="mt-4 border border-[#F06A6A] bg-[#B83232]/20 px-4 py-3 text-sm font-medium text-[#EFECE4]">
            {formError}
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Live Card Preview */}
          <div className="md:col-span-5">
            <p className="font-mono-tech mb-2 text-[11px] font-bold tracking-[0.18em] text-[#58B8B0] uppercase">
              {t.admin.livePreview}
            </p>
            <div className="chamfer-plate overflow-hidden border border-[#E6B84C]/50 bg-[#11151B]">
              <div className="h-36 w-full border-b border-[#2B3544]">
                <ContraptionDiagram
                  visualKey={visualKey}
                  category={category}
                  mediaUrl={mediaUrl || null}
                  alt={previewTitle}
                  className="h-full w-full"
                />
              </div>
              <div className="p-3.5">
                <span className="font-mono-tech text-[10px] font-bold tracking-wider text-[#58B8B0] uppercase">
                  {t.categories[category]}
                </span>
                <p className="font-display mt-0.5 text-2xl font-black text-[#EFECE4] uppercase">
                  {previewTitle}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[#9AA5B4]">{previewTagline}</p>
              </div>
            </div>
          </div>

          {/* Type + Category + Accent Tone + Media Uploader */}
          <div className="space-y-4 md:col-span-7">
            <div>
              <span className="font-mono-tech block text-[11px] font-bold tracking-wider text-[#9AA5B4] uppercase">
                {t.admin.fields.type}
              </span>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {(['BLOCK', 'FARM', 'BUILD'] as EntryType[]).map((itemType) => (
                  <button
                    key={itemType}
                    type="button"
                    onClick={() => handleTypeSelect(itemType)}
                    className={`cursor-pointer border px-3 py-1.5 text-xs font-extrabold uppercase ${
                      type === itemType
                        ? 'border-[#E6B84C] bg-[#E6B84C] text-[#11151B] shadow-[3px_3px_0_#9C7522]'
                        : 'border-[#2B3544] bg-[#11151B] text-[#EFECE4]'
                    }`}
                  >
                    {t.types[itemType]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <span className="font-mono-tech block text-[11px] font-bold tracking-wider text-[#9AA5B4] uppercase">
                  {t.admin.fields.category}
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {CATEGORIES_BY_TYPE[type].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`cursor-pointer border px-2.5 py-1.5 text-[11px] font-bold uppercase ${
                        category === cat
                          ? 'border-[#58B8B0] bg-[#58B8B0] text-[#11151B]'
                          : 'border-[#2B3544] bg-[#11151B] text-[#9AA5B4]'
                      }`}
                    >
                      {t.categories[cat]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-mono-tech block text-[11px] font-bold tracking-wider text-[#9AA5B4] uppercase">
                  {t.admin.fields.accentTone}
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {ACCENT_TONES.map((tone) => (
                    <button
                      key={tone.value}
                      type="button"
                      onClick={() => setAccentTone(tone.value)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 text-[11px] font-bold uppercase ${
                        accentTone === tone.value
                          ? 'border-[#EFECE4] bg-[#EFECE4] text-[#11151B]'
                          : 'border-[#2B3544] bg-[#11151B] text-[#9AA5B4]'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: tone.swatch }}
                      />
                      {tone.value}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <AdminMediaField
              mediaUrl={mediaUrl}
              uploading={uploading}
              t={t}
              onChangeUrl={setMediaUrl}
              onUploadFile={(f) => void handleFileUpload(f)}
            />
          </div>
        </div>
      </div>

      {/* Bilingual Copy Fields */}
      <div className="chamfer-plate space-y-4 border border-[#2B3544] bg-[#181E27] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#E6B84C] uppercase">
              {t.admin.fields.titleEn} *
            </span>
            <input
              required
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
              className="mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2.5 text-sm text-[#EFECE4]"
            />
          </label>
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#E6B84C] uppercase">
              {t.admin.fields.titleTh} *
            </span>
            <input
              required
              value={titleTh}
              onChange={(e) => setTitleTh(e.target.value)}
              className="mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2.5 text-sm text-[#EFECE4]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#9AA5B4] uppercase">
              {t.admin.fields.taglineEn} *
            </span>
            <input
              required
              value={taglineEn}
              onChange={(e) => setTaglineEn(e.target.value)}
              className="mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2.5 text-sm text-[#EFECE4]"
            />
          </label>
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#9AA5B4] uppercase">
              {t.admin.fields.taglineTh} *
            </span>
            <input
              required
              value={taglineTh}
              onChange={(e) => setTaglineTh(e.target.value)}
              className="mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2.5 text-sm text-[#EFECE4]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#9AA5B4] uppercase">
              {t.admin.fields.eli5En} *
            </span>
            <textarea
              required
              rows={3}
              value={eli5En}
              onChange={(e) => setEli5En(e.target.value)}
              className="mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2.5 text-sm text-[#EFECE4]"
            />
          </label>
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#9AA5B4] uppercase">
              {t.admin.fields.eli5Th} *
            </span>
            <textarea
              required
              rows={3}
              value={eli5Th}
              onChange={(e) => setEli5Th(e.target.value)}
              className="mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2.5 text-sm text-[#EFECE4]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#9AA5B4] uppercase">
              {t.admin.fields.funFactEn}
            </span>
            <input
              value={funFactEn}
              onChange={(e) => setFunFactEn(e.target.value)}
              className="mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2 text-sm text-[#EFECE4]"
            />
          </label>
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#9AA5B4] uppercase">
              {t.admin.fields.funFactTh}
            </span>
            <input
              value={funFactTh}
              onChange={(e) => setFunFactTh(e.target.value)}
              className="mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2 text-sm text-[#EFECE4]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#9AA5B4] uppercase">
              {t.admin.fields.slug}
            </span>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="font-mono-tech mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2 text-xs text-[#EFECE4]"
            />
          </label>
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#9AA5B4] uppercase">
              {t.admin.fields.visualKey}
            </span>
            <input
              value={visualKey}
              onChange={(e) => setVisualKey(e.target.value)}
              className="font-mono-tech mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2 text-xs text-[#EFECE4]"
            />
          </label>
          <label className="block">
            <span className="font-mono-tech text-[11px] font-bold text-[#9AA5B4] uppercase">
              {t.admin.fields.sortOrder}
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={sortOrderInput}
              onChange={(e) => setSortOrderInput(e.target.value.replace(/[^0-9-]/g, ''))}
              className="font-mono-tech mt-1 w-full border border-[#2B3544] bg-[#11151B] px-3 py-2 text-xs text-[#EFECE4]"
            />
          </label>
        </div>
      </div>

      <AdminListEditors
        ingredients={ingredients}
        steps={steps}
        t={t}
        onChangeIngredients={setIngredients}
        onChangeSteps={setSteps}
      />

      {/* Bottom Save & 2-Tap Delete Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2B3544] pt-5">
        {initialEntry ? (
          confirmDelete ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#F06A6A]">
                {t.admin.confirmDelete}
              </span>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleDeleteClick()}
                className="cursor-pointer bg-[#B83232] px-3.5 py-2 text-xs font-black text-[#EFECE4] uppercase disabled:opacity-60"
              >
                {deleting ? '...' : t.admin.deleteBtn}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => setConfirmDelete(false)}
                className="cursor-pointer border border-[#2B3544] px-3 py-2 text-xs font-bold text-[#EFECE4]"
              >
                {t.admin.cancelBtn}
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={() => setConfirmDelete(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#F06A6A]/70 px-4 py-2.5 text-xs font-bold text-[#F06A6A] uppercase hover:bg-[#B83232] hover:text-[#EFECE4] disabled:opacity-60"
            >
              <Trash2 className="h-4 w-4" />
              {t.admin.deleteBtn}
            </button>
          )
        ) : (
          <div />
        )}

        <button
          type="submit"
          disabled={busy}
          className="chamfer-plate-sm inline-flex min-h-[48px] cursor-pointer items-center gap-2 bg-[#E6B84C] px-7 py-3 text-sm font-black tracking-widest text-[#11151B] uppercase shadow-[4px_4px_0_#9C7522] transition-all hover:-translate-y-0.5 hover:bg-[#F5CE6E] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {saving ? t.admin.saving : t.admin.saveBtn}
        </button>
      </div>
    </form>
  );
}
