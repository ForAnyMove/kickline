import { SvgIcon } from '@/components/ui/SvgIcon'
import type { SportCategoryTab } from '@/types/sport'

interface SportCategoriesBarProps {
  categories: SportCategoryTab[]
  selectedId: string
  onSelect: (id: string) => void
}

export function SportCategoriesBar({
  categories,
  selectedId,
  onSelect,
}: SportCategoriesBarProps) {
  return (
    <section
      id="categories"
      aria-label="Sports categories"
      className="no-scrollbar flex scroll-mt-[175px] items-stretch gap-2 overflow-x-auto py-1"
    >
      {categories.map((cat) => {
        const isSelected = cat.id === selectedId
        return (
          <div className="h-[81px] flex flex-col items-center px-[10px] py-[6px] gap-1" key={cat.id}>
            <button
              type="button"
              onClick={() => onSelect(cat.id)}
              className={[
                'relative flex h-13 w-13 shrink-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[10px] border px-2 text-center transition',
                isSelected
                  ? 'border-navy-800 ring-1 ring-navy-800 bg-navy-800'
                  : 'border-border-subtle hover:border-border-strong bg-white',
              ].join(' ')}
            >
              {cat.liveCount !== undefined && (
                <span className={`absolute -top-2 -left-0.5 rounded-full bg-status-live px-[5px] py-[1px] text-[10px] font-bold leading-tight text-white`}>
                  Live {cat.liveCount}
                </span>
              )}
              <SvgIcon
                name={cat.icon}
                className={
                  isSelected
                    ? 'h-6 w-6 text-[#ffc93cff]'
                    : 'h-6 w-6 text-navy-800'
                }
              />
            </button>
            <span
              className='text-[11px] leading-tight font-bold text-[rgba(20, 23, 58, 1)]'
            >
              {cat.label}
            </span>
          </div>
        )
      })}
    </section>
  )
}
