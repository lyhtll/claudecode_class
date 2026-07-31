'use client'

import { cn } from '@/lib/utils'
import { BookStatus } from '@/lib/types'

type FilterValue = BookStatus | 'all'

interface StatusFilterProps {
  value: FilterValue
  onChange: (value: FilterValue) => void
  counts: Record<FilterValue, number>
}

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'reading', label: '읽는 중' },
  { value: 'completed', label: '완독' },
  { value: 'want_to_read', label: '읽고 싶음' },
]

export function StatusFilter({ value, onChange, counts }: StatusFilterProps) {
  return (
    <div className="flex gap-1 flex-wrap" role="tablist" aria-label="독서 상태 필터">
      {FILTERS.map((filter) => {
        const active = value === filter.value
        return (
          <button
            key={filter.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(filter.value)}
            className={cn(
              'px-4 py-1.5 rounded-full text-sm font-medium transition-all border',
              active
                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                : 'bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground',
            )}
          >
            {filter.label}
            <span
              className={cn(
                'ml-1.5 text-xs px-1.5 py-0.5 rounded-full',
                active
                  ? 'bg-primary-foreground/20 text-primary-foreground'
                  : 'bg-muted text-muted-foreground',
              )}
            >
              {counts[filter.value]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
