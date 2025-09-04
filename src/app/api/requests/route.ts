import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Request from '../../models/Request';


export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    let body;
    try {
      body = await req.json();
    } catch (err) {
      return NextResponse.json({ message: 'Invalid JSON format' }, { status: 400 });
    }

    const { travelerName, travelerPhone, destination, time, status } = body;

    // Талбарын шаардлагыг шалгах
    if (!travelerName || !travelerPhone || !destination || !time) {
      return NextResponse.json({ message: 'Шаардлагатай талбарууд дутуу байна' }, { status: 400 });
    }

    const newRequest = new Request(body);
    await newRequest.save();

    return NextResponse.json(newRequest, { status: 201 });
  } catch (err: any) {
    console.error('POST /api/requests error:', err); // << Бүрэн алдааг хэвлэх
    return NextResponse.json({ message: 'Failed to create request', error: err.message }, { status: 500 });
  }
}

 // app/api/requests/route.ts


export async function GET() {
  try {
    await connectToDatabase();
    const requests = await Request.find() // <== populate!
    return NextResponse.json(requests);
  } catch (error) {
    return NextResponse.json({ message: 'Failed to fetch requests' }, { status: 500 });
  }
}
