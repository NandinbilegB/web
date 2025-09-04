// app/api/company/[companyId]/route.ts
import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import connectToDatabase from '@/lib/mongodb';
import Company from '../../../models/Company';

export async function GET(
  request: Request,
  { params }: { params: { companyId: string } }
) {
  try {
    await connectToDatabase();
    
    // ObjectId-р хайх (алдаа гарвал 400 буцаана)
    if (!ObjectId.isValid(params.companyId)) {
      return NextResponse.json(
        { message: 'Invalid company ID format' },
        { status: 400 }
      );
    }

    const company = await Company.findById(new ObjectId(params.companyId));
    
    if (!company) {
      return NextResponse.json(
        { message: 'Company not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(company, { status: 200 });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json(
      { message: 'Server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { companyId: string } }
) {
  try {
    await connectToDatabase();
    const body = await request.json();

    if (!ObjectId.isValid(params.companyId)) {
      return NextResponse.json({ message: 'Invalid company ID format' }, { status: 400 });
    }

    const updatedCompany = await Company.findOneAndUpdate(
      { _id: new ObjectId(params.companyId) },
      body,
      { new: true }
    );

    if (!updatedCompany) {
      return NextResponse.json({ message: 'Company not found' }, { status: 404 });
    }

    return NextResponse.json(
      { message: 'Company updated', company: updatedCompany },
      { status: 200 }
    );
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}

// DELETE a company
export async function DELETE(
  request: Request,
  { params }: { params: { companyId: string } }
) {
  try {
    await connectToDatabase();
    
    const deletedCompany = await Company.findByIdAndDelete(params.companyId);
    
    if (!deletedCompany) {
      return NextResponse.json(
        { message: 'Company not found' }, 
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { message: 'Company deleted' }, 
      { status: 200 }
    );
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json(
      { message: 'Failed to delete company' }, 
      { status: 500 }
    );
  }
}