'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Book } from '@/lib/types'
import { STATUS_LABELS } from '@/lib/mock-data'
import { RatingStars } from '@/components/rating-stars'
import { BookForm } from '@/components/book-form'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { ArrowLeft, Pencil, Trash2, BookOpen, CalendarDays, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { updateBook, deleteBook } from '@/app/actions'

const statusStyles: Record<string, string> = {
  reading: 'text-primary bg-primary/10 border-primary/20',
  completed: 'text-accent bg-accent/10 border-accent/20',
  want_to_read: 'text-muted-foreground bg-muted border-border',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function readingDays(started: string, finished: string) {
  const ms = new Date(finished).getTime() - new Date(started).getTime()
  return Math.max(1, Math.round(ms / 86_400_000))
}

function DeleteButton({ title, bookId }: { title: string; bookId: string }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 text-destructive border-destructive/30 hover:bg-destructive/5 hover:text-destructive"
        >
          <Trash2 className="w-3.5 h-3.5" />
          삭제
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="font-serif">책을 삭제할까요?</AlertDialogTitle>
          <AlertDialogDescription>
            &quot;{title}&quot;을(를) 독서 노트에서 삭제합니다. 이 작업은 되돌릴 수 없습니다.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              deleteBook(bookId)
            }}
            className="bg-destructive text-white hover:bg-destructive/90"
          >
            삭제하기
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

interface BookDetailClientProps {
  book: Book
}

export function BookDetailClient({ book }: BookDetailClientProps) {
  const router = useRouter()
  const [editOpen, setEditOpen] = useState(false)

  function handleEdit(data: Omit<Book, 'id' | 'created_at'>) {
    updateBook(book.id, data)
    setEditOpen(false)
  }

  const days =
    book.started_at && book.finished_at
      ? readingDays(book.started_at, book.finished_at)
      : null

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky nav */}
      <nav
        className="sticky top-0 z-20 bg-background/90 backdrop-blur-sm border-b border-border"
        aria-label="페이지 탐색"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/')}
              aria-label="목록으로 돌아가기"
              className="shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <span className="font-serif text-sm sm:text-base font-semibold text-foreground truncate">
              {book.title}
            </span>
          </div>
          {/* Desktop action buttons in nav */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditOpen(true)}
              className="gap-1.5"
            >
              <Pencil className="w-3.5 h-3.5" />
              수정
            </Button>
            <DeleteButton title={book.title} bookId={book.id} />
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Hero: cover + metadata */}
        <article className="flex flex-col sm:flex-row gap-8">
          {/* Cover image */}
          <aside className="shrink-0 flex flex-col items-center sm:items-start gap-4">
            <div
              className="relative w-44 sm:w-52 aspect-[2/3] rounded-2xl overflow-hidden shadow-xl bg-muted ring-1 ring-border/50"
            >
              {book.cover_url ? (
                <Image
                  src={book.cover_url}
                  alt={`${book.title} 표지`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 176px, 208px"
                  priority
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-secondary">
                  <BookOpen className="w-12 h-12 text-muted-foreground/30" aria-hidden="true" />
                  <span className="text-xs text-muted-foreground/50">표지 없음</span>
                </div>
              )}
            </div>

            {/* Mobile action buttons below cover */}
            <div className="flex gap-2 sm:hidden w-44">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditOpen(true)}
                className="gap-1.5 flex-1"
              >
                <Pencil className="w-3.5 h-3.5" />
                수정
              </Button>
              <DeleteButton title={book.title} bookId={book.id} />
            </div>
          </aside>

          {/* Metadata */}
          <div className="flex flex-col gap-5 flex-1">
            {/* Status badge */}
            <span
              className={cn(
                'text-xs font-semibold px-3 py-1 rounded-full border self-start',
                statusStyles[book.status],
              )}
            >
              {STATUS_LABELS[book.status]}
            </span>

            {/* Title & Author */}
            <div>
              <h1 className="font-serif font-bold text-2xl sm:text-3xl text-foreground leading-tight text-balance">
                {book.title}
              </h1>
              <p className="mt-1.5 text-base text-muted-foreground">{book.author}</p>
            </div>

            {/* Star rating */}
            <div className="flex items-center gap-3">
              <RatingStars rating={book.rating} size="lg" />
              {book.rating !== null ? (
                <span className="text-sm font-medium text-muted-foreground tabular-nums">
                  {book.rating} / 5
                </span>
              ) : (
                <span className="text-sm text-muted-foreground/50 italic">별점 없음</span>
              )}
            </div>

            {/* Dates */}
            {(book.started_at || book.finished_at || days) && (
              <dl className="flex flex-col gap-2">
                {book.started_at && (
                  <div className="flex items-center gap-2 text-sm">
                    <CalendarDays className="w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                    <dt className="text-muted-foreground">시작일</dt>
                    <dd className="text-foreground font-medium">{formatDate(book.started_at)}</dd>
                  </div>
                )}
                {book.finished_at && (
                  <div className="flex items-center gap-2 text-sm">
                    <CalendarDays className="w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                    <dt className="text-muted-foreground">완독일</dt>
                    <dd className="text-foreground font-medium">{formatDate(book.finished_at)}</dd>
                  </div>
                )}
                {days !== null && (
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                    <dt className="text-muted-foreground">독서 기간</dt>
                    <dd className="text-foreground font-medium">{days}일</dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </article>

        <Separator className="my-8" />

        {/* Memo section */}
        <section aria-label="감상 및 메모">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-4">
            감상 / 메모
          </h2>
          {book.memo ? (
            <div className="bg-card border border-border rounded-2xl p-5 sm:p-6">
              <p className="text-foreground/85 leading-relaxed whitespace-pre-wrap text-sm sm:text-base">
                {book.memo}
              </p>
            </div>
          ) : (
            <div className="bg-card border border-dashed border-border rounded-2xl p-8 flex flex-col items-center justify-center gap-2 text-center">
              <p className="text-sm text-muted-foreground/60 italic">
                아직 작성된 메모가 없습니다.
              </p>
              <button
                onClick={() => setEditOpen(true)}
                className="text-sm text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
              >
                메모 추가하기
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Edit dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-lg max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">책 정보 수정</DialogTitle>
            <DialogDescription>내용을 수정한 후 저장하세요.</DialogDescription>
          </DialogHeader>
          <BookForm
            initial={book}
            onSubmit={handleEdit}
            onCancel={() => setEditOpen(false)}
            submitLabel="저장하기"
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
