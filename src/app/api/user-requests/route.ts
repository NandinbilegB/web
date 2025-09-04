import { NextRequest, NextResponse } from 'next/server'
import connectToDatabase from '@/lib/mongodb'
import Request from '../../models/Request'

export async function POST(req: NextRequest) {
  await connectToDatabase()
  const body = await req.json()
  const newRequest = new Request({
    tripId: body.tripId,
    phone: body.phone,
    note: body.note,
    status: 'pending'
  })
  await newRequest.save()
  return NextResponse.json({ message: 'Request created' }, { status: 201 })
}
