'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { Book } from '@/lib/types'

export async function createBook(
  data: Omit<Book, 'id' | 'created_at'>
) {
  const supabase = await createSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { error } = await supabase.from('books').insert({
    user_id: user.id,
    title: data.title,
    author: data.author,
    cover_url: data.cover_url,
    status: data.status,
    rating: data.rating,
    memo: data.memo,
    started_at: data.started_at,
    finished_at: data.finished_at,
  })

  if (error) {
    throw new Error(`Failed to create book: ${error.message}`)
  }

  revalidatePath('/')
}

export async function updateBook(
  id: string,
  data: Omit<Book, 'id' | 'created_at'>
) {
  const supabase = await createSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { error } = await supabase
    .from('books')
    .update({
      title: data.title,
      author: data.author,
      cover_url: data.cover_url,
      status: data.status,
      rating: data.rating,
      memo: data.memo,
      started_at: data.started_at,
      finished_at: data.finished_at,
    })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    throw new Error(`Failed to update book: ${error.message}`)
  }

  revalidatePath('/')
  revalidatePath(`/books/${id}`)
}

export async function deleteBook(id: string) {
  const supabase = await createSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { error } = await supabase
    .from('books')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    throw new Error(`Failed to delete book: ${error.message}`)
  }

  redirect('/')
}
