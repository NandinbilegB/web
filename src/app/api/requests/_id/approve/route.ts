import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Request from '../../../../models/Request';
import Destination from '../../../../models/Destinations';
import User from '../../../../models/User';

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const companyId = searchParams.get('companyId');

    if (!companyId) {
      return NextResponse.json({ message: 'Missing companyId' }, { status: 400 });
    }

    // 🔍 Approved эсвэл offers-д энэ company орсон хүсэлтүүдийг авна
    const requests = await Request.find({
      $or: [
        { approvedCompanyId: companyId },
        { offers: { $elemMatch: { companyId } } }
      ],
      status: 'Approved',
    });

    // 🔁 Хэрэглэгч болон аяллын цэгүүдийн нэрсийг тусад нь олж авна
    const formatted = await Promise.all(
      requests.map(async (r) => {
        // 🧍‍♂️ Хэрэглэгчийн мэдээлэл
        const user = await User.findOne({ userId: r.userId });
        const travelerName = user?.name || 'Unknown';
        const travelerPhone = user?.phoneNumber || 'Not provided';

        // 📍 Destination нэрс
        let destinationNames: string[] = [];
        if (Array.isArray(r.destination) && r.destination.length > 0) {
          const destinations = await Destination.find({
            _id: { $in: r.destination },
          });
          destinationNames = destinations.map((d) => d.name);
        }

        return {
          id: r._id.toString(),
          travelerName,
          travelerPhone,
          destinationNames,
          time: r.startDate ? new Date(r.startDate).toLocaleDateString() : 'Not set',
          status: r.status,
        };
      })
    );

    return NextResponse.json(formatted);
  } catch (error) {
    console.error('Approved request fetch error:', error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { companyId } = await req.json();

    await connectToDatabase();

    const updated = await Request.findByIdAndUpdate(
      params.id,
      {
        status: 'Approved',
        approvedCompanyId: companyId,
      },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ message: 'Request not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Request approved', request: updated });
  } catch (error) {
    console.error('Approve error:', error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
