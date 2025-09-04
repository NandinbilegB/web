import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Trip from '../../../models/Trip';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const region = searchParams.get('region')?.trim();
    const season = searchParams.get('season')?.trim();
    const size = searchParams.get('size')?.trim();
    const duration = searchParams.get('duration')?.trim();

    if (mongoose.connections[0].readyState === 0) {
      await mongoose.connect('mongodb://localhost:27017/travelnest');
    }

    const query: any = {};
    if (region) query.direction = { $regex: `^${region}$`, $options: 'i' };
    if (season) query.reason = { $regex: `^${season}$`, $options: 'i' };
    if (size) query.groupSize = { $regex: `^${size}$`, $options: 'i' };
    if (duration) query.duration = { $regex: `^${duration}$`, $options: 'i' };

    const trips = await Trip.find(query).populate('companyId destinations');

    return NextResponse.json(trips);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
