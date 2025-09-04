import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Trip from '../../models/Trip';
import Company from '../../models/Company';

// ✅ GET Trips
export async function GET() {
  await connectToDatabase();

  try {
    const trips = await Trip.find().sort({ createdAt: -1 }).populate('companyId');
    return NextResponse.json(trips);
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ message: 'Failed to fetch trips' }, { status: 500 });
  }
}

// ✅ POST Trip
export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    let body;
    try {
      body = await req.json();
    } catch (err) {
      return NextResponse.json({ message: 'Invalid JSON format' }, { status: 400 });
    }

    const {
      companyId,
      tripName,
      groupSize,
      duration,
      direction,
      reason,
      price,
      province,
      destinations,
      url,
      photos = [],
    } = body;

    if (!companyId || !tripName) {
      return NextResponse.json({ message: 'Company ID болон Trip name шаардлагатай' }, { status: 400 });
    }

    let finalPhotos = photos;

    if (!photos || photos.length === 0) {
      const company = await Company.findById(companyId);
      if (company?.companyImage) {
        finalPhotos = [company.companyImage];
      }
    }

    const newTrip = new Trip({
      companyId,
      tripName,
      groupSize,
      duration,
      direction,
      reason,
      price,
      province,
      destinations,
      url,
      photos: finalPhotos,
    });

    await newTrip.save();

    return NextResponse.json(
      { success: true, message: 'Trip created successfully', trip: newTrip },
      { status: 201 }
    );
  } catch (error) {
    console.error('Trip creation error:', error);
    return NextResponse.json({ message: 'Trip үүсгэхэд алдаа гарлаа', error }, { status: 500 });
  }
}
