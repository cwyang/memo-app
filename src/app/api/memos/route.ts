'use server'

import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { Memo, MemoFormData } from '@/types/memo'

const TABLE = 'memos'

export async function GET() {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .order('updated_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const memos: Memo[] = (data || []).map(row => ({
    id: row.id,
    title: row.title,
    content: row.content,
    category: row.category,
    tags: row.tags || [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }))

  return NextResponse.json(memos)
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as MemoFormData
  const insertPayload = {
    id: crypto.randomUUID(),
    title: body.title,
    content: body.content,
    category: body.category,
    tags: body.tags,
  }

  const { data, error } = await supabase.from(TABLE).insert(insertPayload).select('*').single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const memo: Memo = {
    id: data.id,
    title: data.title,
    content: data.content,
    category: data.category,
    tags: data.tags || [],
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  }

  return NextResponse.json(memo, { status: 201 })
}

export async function PUT(req: NextRequest) {
  const body = (await req.json()) as { id: string; data: MemoFormData }

  const { data, error } = await supabase
    .from(TABLE)
    .update({
      title: body.data.title,
      content: body.data.content,
      category: body.data.category,
      tags: body.data.tags,
    })
    .eq('id', body.id)
    .select('*')
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const memo: Memo = {
    id: data.id,
    title: data.title,
    content: data.content,
    category: data.category,
    tags: data.tags || [],
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  }

  return NextResponse.json(memo)
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  const all = searchParams.get('all')

  if (all === 'true') {
    const { error } = await supabase.from(TABLE).delete().neq('id', '')
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ ok: true })
  }

  if (!id) return NextResponse.json({ error: 'id is required' }, { status: 400 })
  const { error } = await supabase.from(TABLE).delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}

