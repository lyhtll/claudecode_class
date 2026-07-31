import Link from 'next/link'
import Image from 'next/image'
import { Book } from '@/lib/types'
import { STATUS_LABELS } from '@/lib/mock-data'
import { RatingStars } from './rating-stars'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { BookOpen } from 'lucide-react'

interface BookCardProps {
  book: Book
}

const statusBadgeVariant: Record<string, string> = {
  reading: 'bg-primary/10 text-primary border-primary/20',
  completed: 'bg-accent/10 text-accent border-accent/20',
  want_to_read: 'bg-muted text-muted-foreground border-border',
}

export function BookCard({ book }: BookCardProps) {
  return (
    <Link
      href={`/books/${book.id}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
    >
      <article className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col h-full">
        {/* Cover */}
        <div className="relative w-full aspect-[2/3] bg-muted overflow-hidden">
          {book.cover_url ? (
            <Image
              src={book.cover_url}
              alt={`${book.title} 표지`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary">
              <BookOpen className="w-10 h-10 text-muted-foreground/40" />
            </div>
          )}
          {/* Status badge overlay */}
          <div className="absolute top-2 left-2">
            <span
              className={cn(
                'text-xs font-medium px-2 py-0.5 rounded-full border backdrop-blur-sm',
                statusBadgeVariant[book.status],
              )}
            >
              {STATUS_LABELS[book.status]}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-3 flex flex-col gap-1 flex-1">
          <h3 className="font-serif font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {book.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-1">{book.author}</p>
          <div className="mt-auto pt-2">
            <RatingStars rating={book.rating} size="sm" />
          </div>
        </div>
      </article>
    </Link>
  )
}
