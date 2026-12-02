import { Info } from 'lucide-react'
import { CATEGORY_OPTIONS, type ScreeningCategory } from './types'

interface ScreeningCategoryTabsProps {
  category: ScreeningCategory
  currentStep: number
  onCategoryChange: (category: ScreeningCategory) => void
}

export function ScreeningCategoryTabs({
  category,
  currentStep,
  onCategoryChange,
}: ScreeningCategoryTabsProps) {
  const isLocked = currentStep > 2

  return (
    <div className="glass-panel p-4 rounded-3xl space-y-3">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          {CATEGORY_OPTIONS.map((m) => {
            const active = category === m.value
            return (
              <button
                key={m.value}
                type="button"
                disabled={isLocked}
                onClick={() => onCategoryChange(m.value)}
                className={`px-3.5 py-2 rounded-2xl text-left transition-all border ${
                  active
                    ? 'bg-[#0A4174] text-white border-[#0A4174] shadow-sm'
                    : 'bg-white/85 text-[#001D39] border-[#BDD8E9]/70 hover:bg-[#e8f3fa]'
                } ${isLocked ? 'cursor-not-allowed opacity-75' : ''}`}
              >
                <span className="block text-xs font-bold leading-tight">
                  {m.label}
                </span>
                <span
                  className={`block text-[10px] mt-0.5 ${
                    active ? 'text-[#BDD8E9]' : 'text-[#49769F]'
                  }`}
                >
                  {m.subtitle}
                </span>
              </button>
            )
          })}
        </div>

        <div className="text-xs text-[#49769F] flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5 text-[#0A4174] shrink-0" />
          <span>
            {isLocked
              ? 'Bidang terkunci selama melihat hasil pengamatan & ringkasan.'
              : 'Pilih kemampuan belajar yang akan dicek (±10–15 menit per bidang) atau pilih semua.'}
          </span>
        </div>
      </div>
    </div>
  )
}
