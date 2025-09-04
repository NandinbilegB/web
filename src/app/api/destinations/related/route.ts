import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Destination from '../../../models/Destinations';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const region = searchParams.get('region');
  const excludeName = searchParams.get('exclude');

  if (!region) {
    return NextResponse.json({ message: 'Missing region' }, { status: 400 });
  }

  if (mongoose.connections[0].readyState === 0) {
    await mongoose.connect('mongodb://localhost:27017/travelnest');
  }

  const related = await Destination.find({
    region: region,
    name: { $ne: excludeName },
  })
    .limit(4)
    .lean();

  return NextResponse.json(related);
}
