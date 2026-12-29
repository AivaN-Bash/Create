import { Plus, X } from 'lucide-react';
import type { Dictionary } from '../lib/i18n';
import type { IngredientItem, StepItem } from '../types/wiki';

interface AdminListEditorsProps {
  ingredients: IngredientItem[];
  steps: StepItem[];
  t: Dictionary;
  onChangeIngredients: (next: IngredientItem[]) => void;
  onChangeSteps: (next: StepItem[]) => void;
}

export function AdminListEditors({
  ingredients,
  steps,
  t,
  onChangeIngredients,
  onChangeSteps,
}: AdminListEditorsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      {/* Parts */}
      <div className="chamfer-plate border border-[#332D26] bg-[#1E1B18] p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-mono-tech text-xs font-bold tracking-[0.18em] text-[#D4A14B] uppercase">
            {t.admin.fields.ingredients}
          </h3>
          <button
            type="button"
            onClick={() =>
              onChangeIngredients([...ingredients, { nameEn: '', nameTh: '', qty: '1x' }])
            }
            className="inline-flex cursor-pointer items-center gap-1 border border-[#D4A14B] px-2.5 py-1 text-xs font-bold text-[#D4A14B] hover:bg-[#D4A14B] hover:text-[#141210]"
          >
            <Plus className="h-3.5 w-3.5" />
            {t.admin.addIngredient}
          </button>
        </div>
        <div className="space-y-2.5">
          {ingredients.map((item, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2">
              <input
                placeholder="Part EN"
                value={item.nameEn}
                onChange={(e) =>
                  onChangeIngredients(
                    ingredients.map((row, i) =>
                      i === idx ? { ...row, nameEn: e.target.value } : row
                    )
                  )
                }
                className="col-span-5 border border-[#332D26] bg-[#141210] px-2.5 py-2 text-xs text-[#F3EBDC]"
              />
              <input
                placeholder="ชื่อชิ้นส่วน TH"
                value={item.nameTh}
                onChange={(e) =>
                  onChangeIngredients(
                    ingredients.map((row, i) =>
                      i === idx ? { ...row, nameTh: e.target.value } : row
                    )
                  )
                }
                className="col-span-4 border border-[#332D26] bg-[#141210] px-2.5 py-2 text-xs text-[#F3EBDC]"
              />
              <input
                placeholder="1x"
                value={item.qty}
                onChange={(e) =>
                  onChangeIngredients(
                    ingredients.map((row, i) =>
                      i === idx ? { ...row, qty: e.target.value } : row
                    )
                  )
                }
                className="font-mono-tech col-span-2 border border-[#332D26] bg-[#141210] px-2 py-2 text-xs text-[#D4A14B]"
              />
              <button
                type="button"
                aria-label="Remove ingredient"
                onClick={() => onChangeIngredients(ingredients.filter((_, i) => i !== idx))}
                className="col-span-1 flex cursor-pointer items-center justify-center border border-[#332D26] bg-[#141210] text-[#AEA391] hover:border-[#E03A3A] hover:text-[#E03A3A]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="chamfer-plate border border-[#332D26] bg-[#1E1B18] p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-mono-tech text-xs font-bold tracking-[0.18em] text-[#D4A14B] uppercase">
            {t.admin.fields.steps}
          </h3>
          <button
            type="button"
            onClick={() => onChangeSteps([...steps, { en: '', th: '' }])}
            className="inline-flex cursor-pointer items-center gap-1 border border-[#D4A14B] px-2.5 py-1 text-xs font-bold text-[#D4A14B] hover:bg-[#D4A14B] hover:text-[#141210]"
          >
            <Plus className="h-3.5 w-3.5" />
            {t.admin.addStep}
          </button>
        </div>
        <div className="space-y-2.5">
          {steps.map((step, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2">
              <input
                placeholder={`Step ${idx + 1} EN`}
                value={step.en}
                onChange={(e) =>
                  onChangeSteps(
                    steps.map((row, i) => (i === idx ? { ...row, en: e.target.value } : row))
                  )
                }
                className="col-span-5 border border-[#332D26] bg-[#141210] px-2.5 py-2 text-xs text-[#F3EBDC]"
              />
              <input
                placeholder={`ขั้นที่ ${idx + 1} TH`}
                value={step.th}
                onChange={(e) =>
                  onChangeSteps(
                    steps.map((row, i) => (i === idx ? { ...row, th: e.target.value } : row))
                  )
                }
                className="col-span-6 border border-[#332D26] bg-[#141210] px-2.5 py-2 text-xs text-[#F3EBDC]"
              />
              <button
                type="button"
                aria-label="Remove step"
                onClick={() => onChangeSteps(steps.filter((_, i) => i !== idx))}
                className="col-span-1 flex cursor-pointer items-center justify-center border border-[#332D26] bg-[#141210] text-[#AEA391] hover:border-[#E03A3A] hover:text-[#E03A3A]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
