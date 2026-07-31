export type BookStatus = 'reading' | 'completed' | 'want_to_read'

export interface Book {
  id: string
  title: string
  author: string
  cover_url: string | null
  status: BookStatus
  rating: number | null
  memo: string | null
  started_at: string | null
  finished_at: string | null
  created_at: string
}
