import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/mongoose';
import { Product } from '@/models/Product';
import { Vendor } from '@/models/Vendor';
import { Order } from '@/models/Order';
import { MOCK_VENDORS, MOCK_PRODUCTS, MOCK_ORDERS } from '@/lib/data';

// Only callable in development or with the correct secret (header or query param)
export async function POST(req: Request) {
  const url = new URL(req.url);
  const secret = req.headers.get('x-seed-secret') ?? url.searchParams.get('secret');
  const expected = process.env.SEED_SECRET ?? 'garmi_seed_2026';
  if (process.env.NODE_ENV === 'production' && secret?.trim() !== expected.trim()) {
    return NextResponse.json({ error: 'Forbidden', got: secret?.length, expected: expected.length }, { status: 403 });
  }

  try {
    await connectDB();

    await Promise.all([
      Vendor.deleteMany({}),
      Product.deleteMany({}),
      Order.deleteMany({}),
    ]);

    const vendors = MOCK_VENDORS.map((v) => ({
      userId: v.userId,
      storeName: v.storeName,
      description: v.description,
      logo: v.logo,
      banner: v.banner,
      category: v.category,
      status: v.status,
      rating: v.rating,
      totalSales: v.totalSales,
      totalProducts: v.totalProducts,
      address: v.address,
      phone: v.phone,
      email: v.email,
    }));

    const products = MOCK_PRODUCTS.map((p) => ({
      vendorId: p.vendorId,
      vendorName: p.vendorName,
      name: p.name,
      description: p.description,
      price: p.price,
      comparePrice: p.comparePrice,
      images: p.images,
      category: p.category,
      tags: p.tags,
      stock: p.stock,
      status: p.status,
      rating: p.rating,
      reviewCount: p.reviewCount,
    }));

    const [insertedVendors, insertedProducts] = await Promise.all([
      Vendor.insertMany(vendors),
      Product.insertMany(products),
    ]);

    return NextResponse.json({
      success: true,
      seeded: {
        vendors: insertedVendors.length,
        products: insertedProducts.length,
      },
    });
  } catch (err) {
    console.error('Seed error:', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
