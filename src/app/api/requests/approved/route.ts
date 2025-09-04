import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Request from '../../../models/Request';

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const companyId = searchParams.get('companyId');

    if (!companyId) {
      return NextResponse.json({ message: 'Missing companyId' }, { status: 400 });
    }

    const approvedRequests = await Request.find({
      status: 'Approved',
      offers: { $elemMatch: { companyId } },
    });

    return NextResponse.json(approvedRequests);
  } catch (error) {
    console.error('Error fetching approved requests:', error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
