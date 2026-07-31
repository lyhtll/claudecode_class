'use client'

import { useState } from 'react'
import { Book, BookStatus } from '@/lib/types'
import { RatingStars } from './rating-stars'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface BookFormProps {
  initial?: Partial<Book>
  onSubmit: (data: Omit<Book, 'id' | 'created_at'>) => void
  onCancel: () => void
  submitLabel?: string
}

const STATUS_OPTIONS: { value: BookStatus; label: string }[] = [
  { value: 'want_to_read', label: '읽고 싶음' },
  { value: 'reading', label: '읽는 중' },
  { value: 'completed', label: '완독' },
]

export function BookForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel = '저장하기',
}: BookFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [author, setAuthor] = useState(initial?.author ?? '')
  const [coverUrl, setCoverUrl] = useState(initial?.cover_url ?? '')
  const [status, setStatus] = useState<BookStatus>(initial?.status ?? 'want_to_read')
  const [rating, setRating] = useState<number | null>(initial?.rating ?? null)
  const [memo, setMemo] = useState(initial?.memo ?? '')
  const [startedAt, setStartedAt] = useState(initial?.started_at ?? '')
  const [finishedAt, setFinishedAt] = useState(initial?.finished_at ?? '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit({
      title,
      author,
      cover_url: coverUrl || null,
      status,
      rating,
      memo: memo || null,
      started_at: startedAt || null,
      finished_at: finishedAt || null,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Title & Author */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bf-title" className="text-sm font-medium text-foreground">
            제목 <span className="text-destructive">*</span>
          </label>
          <Input
            id="bf-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="책 제목을 입력하세요"
            required
            className="bg-background"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bf-author" className="text-sm font-medium text-foreground">
            저자 <span className="text-destructive">*</span>
          </label>
          <Input
            id="bf-author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="저자명을 입력하세요"
            required
            className="bg-background"
          />
        </div>
      </div>

      {/* Cover URL */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="bf-cover" className="text-sm font-medium text-foreground">
          표지 이미지 URL
        </label>
        <Input
          id="bf-cover"
          type="url"
          value={coverUrl}
          onChange={(e) => setCoverUrl(e.target.value)}
          placeholder="https://..."
          className="bg-background"
        />
      </div>

      {/* Status */}
      <div className="flex flex-col gap-1.5">
        <p className="text-sm font-medium text-foreground">독서 상태</p>
        <div className="flex gap-2 flex-wrap">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setStatus(opt.value)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm border font-medium transition-all',
                status === opt.value
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card text-muted-foreground border-border hover:border-primary/40',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="flex flex-col gap-1.5">
        <p className="text-sm font-medium text-foreground">별점</p>
        <div className="flex items-center gap-3">
          <RatingStars rating={rating} interactive onChange={setRating} size="lg" />
          {rating !== null && (
            <button
              type="button"
              onClick={() => setRating(null)}
              className="text-xs text-muted-foreground hover:text-foreground underline"
            >
              초기화
            </button>
          )}
        </div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bf-started" className="text-sm font-medium text-foreground">
            시작일
          </label>
          <Input
            id="bf-started"
            type="date"
            value={startedAt}
            onChange={(e) => setStartedAt(e.target.value)}
            className="bg-background"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bf-finished" className="text-sm font-medium text-foreground">
            완독일
          </label>
          <Input
            id="bf-finished"
            type="date"
            value={finishedAt}
            onChange={(e) => setFinishedAt(e.target.value)}
            className="bg-background"
          />
        </div>
      </div>

      {/* Memo */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="bf-memo" className="text-sm font-medium text-foreground">
          감상 / 메모
        </label>
        <Textarea
          id="bf-memo"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="이 책에 대한 생각을 자유롭게 적어보세요..."
          rows={4}
          className="resize-none bg-background"
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-1">
        <Button type="button" variant="outline" onClick={onCancel}>
          취소
        </Button>
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  )
}
