'use client'

import { useState, useMemo } from 'react'
import { Book, BookStatus } from '@/lib/types'
import { BookCard } from '@/components/book-card'
import { StatusFilter } from '@/components/status-filter'
import { BookForm } from '@/components/book-form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Search, Plus, BookOpen } from 'lucide-react'
import { createBook } from '@/app/actions'

type FilterValue = BookStatus | 'all'

interface HomeClientProps {
  initialBooks: Book[]
  onLogout: () => Promise<void>
}

export function HomeClient({ initialBooks, onLogout }: HomeClientProps) {
  const [filter, setFilter] = useState<FilterValue>('all')
  const [search, setSearch] = useState('')
  const [addOpen, setAddOpen] = useState(false)

  const counts = useMemo(() => {
    const c: Record<FilterValue, number> = {
      all: initialBooks.length,
      reading: 0,
      completed: 0,
      want_to_read: 0,
    }
    initialBooks.forEach((b) => c[b.status]++)
    return c
  }, [initialBooks])

  const filtered = useMemo(() => {
    return initialBooks.filter((b) => {
      if (filter !== 'all' && b.status !== filter) return false
      if (search.trim()) {
        const q = search.toLowerCase()
        return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
      }
      return true
    })
  }, [initialBooks, filter, search])

  function handleAdd(data: Omit<Book, 'id' | 'created_at'>) {
    createBook(data)
    setAddOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-primary" aria-hidden="true" />
            <h1 className="font-serif font-bold text-xl text-foreground tracking-tight">
              내 독서 노트
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setAddOpen(true)}
              size="sm"
              className="gap-1.5 hidden sm:flex"
            >
              <Plus className="w-4 h-4" />
              책 추가하기
            </Button>
            <form action={onLogout} className="hidden sm:block">
              <Button type="submit" variant="outline" size="sm">
                로그아웃
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Stats bar */}
        <section
          aria-label="독서 통계"
          className="grid grid-cols-3 gap-3"
        >
          {(
            [
              { status: 'completed', label: '완독' },
              { status: 'reading', label: '읽는 중' },
              { status: 'want_to_read', label: '읽고 싶음' },
            ] as const
          ).map(({ status, label }) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className="bg-card border border-border rounded-2xl p-3 sm:p-4 text-center hover:border-primary/30 transition-colors"
            >
              <p className="font-serif font-bold text-2xl sm:text-3xl text-foreground">
                {counts[status]}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{label}</p>
            </button>
          ))}
        </section>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="제목 또는 저자로 검색"
            className="pl-9 bg-card"
            aria-label="책 검색"
          />
        </div>

        {/* Filter tabs */}
        <StatusFilter value={filter} onChange={setFilter} counts={counts} />

        {/* Book grid */}
        {filtered.length > 0 ? (
          <section aria-label="책 목록">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filtered.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </section>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
            <BookOpen className="w-12 h-12 text-muted-foreground/30" />
            <p className="font-serif text-lg text-muted-foreground">
              {search ? '검색 결과가 없습니다.' : '아직 책이 없습니다.'}
            </p>
            {!search && (
              <Button variant="outline" onClick={() => setAddOpen(true)} className="mt-2">
                첫 번째 책 추가하기
              </Button>
            )}
          </div>
        )}
      </main>

      {/* Floating add button (mobile) */}
      <Button
        onClick={() => setAddOpen(true)}
        size="icon"
        className="sm:hidden fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-30"
        aria-label="책 추가하기"
      >
        <Plus className="w-6 h-6" />
      </Button>

      {/* Mobile logout button */}
      <form action={onLogout} className="sm:hidden fixed bottom-6 left-6 z-30">
        <Button type="submit" variant="outline" size="sm">
          로그아웃
        </Button>
      </form>

      {/* Add book dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-lg max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">새 책 추가</DialogTitle>
            <DialogDescription>읽은 책이나 읽고 싶은 책을 기록해보세요.</DialogDescription>
          </DialogHeader>
          <BookForm
            onSubmit={handleAdd}
            onCancel={() => setAddOpen(false)}
            submitLabel="추가하기"
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
