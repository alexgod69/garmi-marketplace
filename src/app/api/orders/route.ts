import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/mongoose';
import { Order } from '@/models/Order';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const customerId = searchParams.get('customerId');
    const vendorId = searchParams.get('vendorId');

    const query: Record<string, unknown> = {};
    if (customerId) query.customerId = customerId;
    if (vendorId) query.vendorId = vendorId;

    const orders = await Order.find(query).sort({ createdAt: -1 }).limit(100).lean();
    return NextResponse.json(orders);
  } catch (err) {
    console.error('GET /api/orders', err);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const order = await Order.create({ ...body, status: 'pending' });
    return NextResponse.json(order, { status: 201 });
  } catch (err) {
    console.error('POST /api/orders', err);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
