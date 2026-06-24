import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { jd } = await req.json()

  const res = await fetch('http://localhost:8000/api/analyze-jd', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jd })
  })

  const data = await res.json()
  return NextResponse.json(data)
}
