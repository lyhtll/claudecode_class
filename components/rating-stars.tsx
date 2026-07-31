'use client'

import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RatingStarsProps {
  rating: number | null
  /** If true, clicking the stars changes the value */
  interactive?: boolean
  onChange?: (rating: number) => void
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = {
  sm: 14,
  md: 18,
  lg: 22,
}

export function RatingStars({
  rating,
  interactive = false,
  onChange,
  size = 'md',
}: RatingStarsProps) {
  const px = sizeMap[size]

  return (
    <div className="flex items-center gap-0.5" aria-label={`별점 ${rating ?? 0}점`}>
      {Array.from({ length: 5 }, (_, i) => {
        const filled = rating !== null && i < rating
        return (
          <button
            key={i}
            type={interactive ? 'button' : undefined}
            disabled={!interactive}
            onClick={() => interactive && onChange?.(i + 1)}
            className={cn(
              'transition-transform',
              interactive
                ? 'cursor-pointer hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm'
                : 'cursor-default pointer-events-none',
            )}
            aria-label={interactive ? `${i + 1}점` : undefined}
          >
            <Star
              width={px}
              height={px}
              className={cn(
                'transition-colors',
                filled
                  ? 'fill-accent text-accent'
                  : 'fill-transparent text-muted-foreground/40',
              )}
            />
          </button>
        )
      })}
    </div>
  )
}
