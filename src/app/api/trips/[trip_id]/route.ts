import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Trip from '../../../models/Trip';
import Destination from '@/models/Destination'; // ✅ заавал import хийх

export async function GET(
  req: NextRequest,
  { params }: { params: { trip_id: string } }
) {
  try {
    await connectToDatabase();

    const trip = await Trip.findById(params.trip_id);

    if (!trip) {
      return NextResponse.json({ message: 'Trip not found' }, { status: 404 });
    }

    return NextResponse.json(trip);
  } catch (error) {
    console.error('GET trip error:', error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
export async function PUT(req: NextRequest, { params }: { params: { trip_id: string } }) {
  try {
    await connectToDatabase();
    const update = await req.json();
    const updatedTrip = await Trip.findByIdAndUpdate(params.trip_id, update, { new: true });
    return NextResponse.json(updatedTrip);
  } catch (error) {
    return NextResponse.json({ message: 'Failed to update trip', error }, { status: 500 });
  }
}
