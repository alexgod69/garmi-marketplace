import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/mongoose';
import { Vendor } from '@/models/Vendor';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status') ?? 'approved';
    const vendors = await Vendor.find({ status }).sort({ createdAt: -1 }).lean();
    return NextResponse.json(vendors);
  } catch (err) {
    console.error('GET /api/vendors', err);
    return NextResponse.json({ error: 'Failed to fetch vendors' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const vendor = await Vendor.create(body);
    return NextResponse.json(vendor, { status: 201 });
  } catch (err) {
    console.error('POST /api/vendors', err);
    return NextResponse.json({ error: 'Failed to create vendor' }, { status: 500 });
  }
}
