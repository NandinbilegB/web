import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Order from '../../models/Order';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { tripId, userId, phone, additionalInfo } = body;

    if (!tripId || !userId || !phone) {
      return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
    }

    await connectToDatabase();

    const newOrder = new Order({
      tripId,
      userId,
      phone,
      additionalInfo,
    });

    await newOrder.save();

    return NextResponse.json({ message: 'Order created' }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
