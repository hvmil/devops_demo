import { NextRequest, NextResponse } from 'next/server'

let items: { id: number; name: string }[] = []
let nextId = 1

export async function GET() {
  return NextResponse.json(items)
}

export async function POST(req: NextRequest) {
  const data = await req.json()
  if (!data.name) return NextResponse.json({ error: 'Name required' }, { status: 400 })

  const newItem = { id: nextId++, name: data.name }
  items.push(newItem)
  return NextResponse.json(newItem, { status: 201 })
}

export async function PUT(req: NextRequest) {
  const data = await req.json()
  if (!data.id || !data.name) return NextResponse.json({ error: 'ID and Name required' }, { status: 400 })

  const index = items.findIndex(item => item.id === data.id)
  if (index === -1) return NextResponse.json({ error: 'Item not found' }, { status: 404 })

  items[index].name = data.name
  return NextResponse.json(items[index])
}

export async function DELETE(req: NextRequest) {
  const data = await req.json()
  if (!data.id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

  items = items.filter(item => item.id !== data.id)
  return NextResponse.json({ success: true })
}
