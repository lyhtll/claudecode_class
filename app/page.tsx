import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { HomeClient } from '@/components/home-client'
import { logout } from '@/app/login/actions'

export default async function Home() {
  const supabase = await createSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: books, error } = await supabase
    .from('books')
    .select('id,title,author,cover_url,status,rating,memo,started_at,finished_at,created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(`Failed to fetch books: ${error.message}`)
  }

  return <HomeClient initialBooks={books || []} onLogout={logout} />
}
