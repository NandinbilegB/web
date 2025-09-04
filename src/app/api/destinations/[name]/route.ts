import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Destination from '../../../models/Destinations';

export async function GET(req: NextRequest, { params }: { params: { name: string } }) {
  const name = params?.name?.trim();

  if (!name) {
    return NextResponse.json({ message: 'Invalid name' }, { status: 400 });
  }

  if (mongoose.connections[0].readyState === 0) {
    await mongoose.connect('mongodb://localhost:27017/travelnest');
  }

  const destination = await Destination.findOne({
    name: { $regex: new RegExp(`^${name}$`, 'i') },
  });

  if (!destination) {
    return NextResponse.json({ message: 'Destination not found' }, { status: 404 });
  }

  return NextResponse.json(destination);
}
