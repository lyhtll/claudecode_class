import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { BookDetailClient } from '@/components/book-detail-client'
import { Button } from '@/components/ui/button'
import { BookOpen } from 'lucide-react'

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: book, error } = await supabase
    .from('books')
    .select('id,title,author,cover_url,status,rating,memo,started_at,finished_at,created_at')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (error || !book) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <BookOpen className="w-16 h-16 text-muted-foreground/30" aria-hidden="true" />
        <p className="font-serif text-lg text-muted-foreground">책을 찾을 수 없습니다.</p>
        <Button variant="outline" onClick={() => redirect('/')}>
          목록으로 돌아가기
        </Button>
      </div>
    )
  }

  return <BookDetailClient book={book} />
}
