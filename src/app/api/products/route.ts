import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/mongoose';
import { Product } from '@/models/Product';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const vendorId = searchParams.get('vendorId');
    const status = searchParams.get('status') ?? 'active';

    const query: Record<string, unknown> = { status };
    if (category && category !== 'All') query.category = category;
    if (vendorId) query.vendorId = vendorId;
    if (search) query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { vendorName: { $regex: search, $options: 'i' } },
    ];

    const products = await Product.find(query).sort({ createdAt: -1 }).limit(100).lean();
    return NextResponse.json(products);
  } catch (err) {
    console.error('GET /api/products', err);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const product = await Product.create(body);
    return NextResponse.json(product, { status: 201 });
  } catch (err) {
    console.error('POST /api/products', err);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
