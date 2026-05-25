import { Vendor, Product, Order, User } from '@/types';

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Admin User', email: 'admin@garmi.in', role: 'admin', createdAt: '2024-01-01' },
  { id: 'u2', name: 'Ravi Sharma', email: 'ravi@teahouse.in', role: 'vendor', createdAt: '2024-02-10' },
  { id: 'u3', name: 'Priya Patel', email: 'priya@silkroute.in', role: 'vendor', createdAt: '2024-03-05' },
  { id: 'u4', name: 'Arjun Mehta', email: 'arjun@spicegarden.in', role: 'vendor', createdAt: '2024-04-01' },
  { id: 'u5', name: 'Sneha Roy', email: 'sneha@customer.in', role: 'customer', createdAt: '2024-05-12' },
  { id: 'u6', name: 'Vikram Das', email: 'vikram@handicrafts.in', role: 'vendor', createdAt: '2024-01-20' },
];

export const MOCK_VENDORS: Vendor[] = [
  {
    id: 'v1', userId: 'u2', storeName: 'Darjeeling Tea House',
    description: 'Premium teas sourced directly from the hills of Darjeeling and Assam. Family-run since 1982.',
    logo: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop',
    banner: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1200&h=400&fit=crop',
    category: 'Food & Beverages', status: 'approved', rating: 4.8,
    totalSales: 1240, totalProducts: 18, joinedAt: '2024-02-10',
    address: 'Darjeeling, West Bengal', phone: '+91 98300 11223', email: 'ravi@teahouse.in',
  },
  {
    id: 'v2', userId: 'u3', storeName: 'Silk Route Textiles',
    description: 'Handwoven sarees, dupattas and fabrics from Varanasi artisans. Authentic Banarasi silk.',
    logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
    banner: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1200&h=400&fit=crop',
    category: 'Fashion & Textiles', status: 'approved', rating: 4.6,
    totalSales: 870, totalProducts: 34, joinedAt: '2024-03-05',
    address: 'Varanasi, Uttar Pradesh', phone: '+91 94150 55678', email: 'priya@silkroute.in',
  },
  {
    id: 'v3', userId: 'u4', storeName: 'Spice Garden',
    description: 'Organic spices and masalas from Kerala\'s lush farms. No additives, just pure flavour.',
    logo: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200&h=200&fit=crop',
    banner: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=400&fit=crop',
    category: 'Food & Beverages', status: 'approved', rating: 4.9,
    totalSales: 2100, totalProducts: 26, joinedAt: '2024-04-01',
    address: 'Kochi, Kerala', phone: '+91 99470 33456', email: 'arjun@spicegarden.in',
  },
  {
    id: 'v4', userId: 'u6', storeName: 'Rajasthani Handicrafts',
    description: 'Traditional Rajasthani art — block prints, pottery, and home décor by local artisans.',
    logo: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=200&h=200&fit=crop',
    banner: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=1200&h=400&fit=crop',
    category: 'Arts & Crafts', status: 'approved', rating: 4.7,
    totalSales: 640, totalProducts: 52, joinedAt: '2024-01-20',
    address: 'Jaipur, Rajasthan', phone: '+91 98290 77890', email: 'vikram@handicrafts.in',
  },
  {
    id: 'v5', userId: 'u2', storeName: 'Himalayan Honey Co.',
    description: 'Wild-harvested honey from the Himalayan foothills. Certified organic and raw.',
    logo: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200&h=200&fit=crop',
    banner: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=1200&h=400&fit=crop',
    category: 'Food & Beverages', status: 'pending', rating: 0,
    totalSales: 0, totalProducts: 5, joinedAt: '2026-05-20',
    address: 'Shimla, Himachal Pradesh', phone: '+91 94180 22345', email: 'honey@himalayan.in',
  },
];

export const MOCK_PRODUCTS: Product[] = [
  // Tea House
  {
    id: 'p1', vendorId: 'v1', vendorName: 'Darjeeling Tea House',
    name: 'First Flush Darjeeling Tea', description: 'The champagne of teas. Light, floral and exquisitely smooth. Plucked in spring when the tea bushes first flush with new growth.',
    price: 649, comparePrice: 899, images: ['https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&h=600&fit=crop'],
    category: 'Tea', tags: ['darjeeling', 'first-flush', 'premium', 'organic'], stock: 200,
    status: 'active', rating: 4.9, reviewCount: 128, createdAt: '2024-02-15',
  },
  {
    id: 'p2', vendorId: 'v1', vendorName: 'Darjeeling Tea House',
    name: 'Assam CTC Breakfast Blend', description: 'Bold, malty and full-bodied. Perfect with milk and sugar for a hearty morning chai.',
    price: 299, comparePrice: 399, images: ['https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop'],
    category: 'Tea', tags: ['assam', 'ctc', 'breakfast', 'strong'], stock: 450,
    status: 'active', rating: 4.7, reviewCount: 214, createdAt: '2024-02-16',
  },
  {
    id: 'p3', vendorId: 'v1', vendorName: 'Darjeeling Tea House',
    name: 'Green Tulsi Herbal Infusion', description: 'Caffeine-free blend of green tea and holy basil (tulsi). Calming and immunity-boosting.',
    price: 449, images: ['https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&h=600&fit=crop'],
    category: 'Herbal Tea', tags: ['tulsi', 'green-tea', 'herbal', 'wellness'], stock: 120,
    status: 'active', rating: 4.8, reviewCount: 76, createdAt: '2024-03-01',
  },
  // Silk Route
  {
    id: 'p4', vendorId: 'v2', vendorName: 'Silk Route Textiles',
    name: 'Banarasi Silk Saree – Royal Blue', description: 'Authentic Banarasi silk saree with intricate zari work. Hand-woven by master weavers of Varanasi. 6.5 metres including blouse piece.',
    price: 8999, comparePrice: 12999, images: ['https://images.unsplash.com/photo-1610189019599-3f0c2a5c1b84?w=600&h=600&fit=crop'],
    category: 'Sarees', tags: ['banarasi', 'silk', 'zari', 'wedding'], stock: 25,
    status: 'active', rating: 4.9, reviewCount: 47, createdAt: '2024-03-10',
  },
  {
    id: 'p5', vendorId: 'v2', vendorName: 'Silk Route Textiles',
    name: 'Cotton Chanderi Dupatta', description: 'Lightweight Chanderi cotton dupatta with delicate golden border. Versatile and elegant.',
    price: 1299, comparePrice: 1799, images: ['https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop'],
    category: 'Dupattas', tags: ['chanderi', 'cotton', 'dupatta', 'lightweight'], stock: 80,
    status: 'active', rating: 4.5, reviewCount: 33, createdAt: '2024-03-15',
  },
  // Spice Garden
  {
    id: 'p6', vendorId: 'v3', vendorName: 'Spice Garden',
    name: 'Kerala Pepper – Premium Grade', description: 'Sun-dried black pepper from the Malabar coast. Intense aroma, sharp heat. The king of spices at its finest.',
    price: 399, comparePrice: 549, images: ['https://images.unsplash.com/photo-1599690925058-90e1a0b56154?w=600&h=600&fit=crop'],
    category: 'Spices', tags: ['pepper', 'black-pepper', 'kerala', 'organic'], stock: 350,
    status: 'active', rating: 4.9, reviewCount: 189, createdAt: '2024-04-05',
  },
  {
    id: 'p7', vendorId: 'v3', vendorName: 'Spice Garden',
    name: 'Garam Masala Blend – Artisan', description: '12-spice blend slow-roasted and ground fresh. No fillers, no colour additives. Transforms any dish.',
    price: 349, comparePrice: 499, images: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=600&fit=crop'],
    category: 'Spice Blends', tags: ['garam-masala', 'blend', 'artisan', 'no-additives'], stock: 200,
    status: 'active', rating: 4.8, reviewCount: 142, createdAt: '2024-04-06',
  },
  {
    id: 'p8', vendorId: 'v3', vendorName: 'Spice Garden',
    name: 'Kashmiri Red Chilli Powder', description: 'Vibrant red colour with mild heat. Gives dishes that rich restaurant-style colour without burning.',
    price: 279, images: ['https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&h=600&fit=crop'],
    category: 'Spices', tags: ['chilli', 'kashmiri', 'mild', 'colour'], stock: 300,
    status: 'active', rating: 4.7, reviewCount: 98, createdAt: '2024-04-10',
  },
  // Rajasthani Handicrafts
  {
    id: 'p9', vendorId: 'v4', vendorName: 'Rajasthani Handicrafts',
    name: 'Blue Pottery Serving Bowl Set', description: 'Set of 4 hand-painted blue pottery bowls from Jaipur. Food-safe glaze. Each piece is unique — slight variations are part of the art.',
    price: 1499, comparePrice: 1999, images: ['https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=600&fit=crop'],
    category: 'Home Décor', tags: ['blue-pottery', 'jaipur', 'handmade', 'bowl'], stock: 45,
    status: 'active', rating: 4.8, reviewCount: 62, createdAt: '2024-01-25',
  },
  {
    id: 'p10', vendorId: 'v4', vendorName: 'Rajasthani Handicrafts',
    name: 'Block Print Bed Cover – Indigo', description: 'Hand block-printed cotton bed cover in traditional Bagru indigo print. 90"×108". Washes beautifully.',
    price: 2299, comparePrice: 3199, images: ['https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&h=600&fit=crop'],
    category: 'Home Textiles', tags: ['block-print', 'indigo', 'bagru', 'cotton'], stock: 30,
    status: 'active', rating: 4.7, reviewCount: 41, createdAt: '2024-02-01',
  },
  {
    id: 'p11', vendorId: 'v4', vendorName: 'Rajasthani Handicrafts',
    name: 'Camel Leather Mojari – Handstitched', description: 'Traditional Rajasthani mojari shoes in camel leather. Hand-embroidered with thread and mirror work. Available sizes 5–11.',
    price: 1799, comparePrice: 2499, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop'],
    category: 'Footwear', tags: ['mojari', 'leather', 'handmade', 'traditional'], stock: 60,
    status: 'active', rating: 4.6, reviewCount: 28, createdAt: '2024-02-15',
  },
];

export const CATEGORIES = [
  'All', 'Food & Beverages', 'Fashion & Textiles', 'Arts & Crafts',
  'Home Décor', 'Spices', 'Tea', 'Sarees', 'Footwear',
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord1', customerId: 'u5', customerName: 'Sneha Roy', customerEmail: 'sneha@customer.in',
    vendorId: 'v1', vendorName: 'Darjeeling Tea House',
    items: [{ product: MOCK_PRODUCTS[0], quantity: 2 }, { product: MOCK_PRODUCTS[1], quantity: 1 }],
    total: 1597, status: 'delivered',
    shippingAddress: { street: '12 Park Street', city: 'Kolkata', state: 'West Bengal', zipCode: '700016', country: 'India' },
    paymentMethod: 'UPI', createdAt: '2026-05-10', updatedAt: '2026-05-14',
  },
  {
    id: 'ord2', customerId: 'u5', customerName: 'Sneha Roy', customerEmail: 'sneha@customer.in',
    vendorId: 'v3', vendorName: 'Spice Garden',
    items: [{ product: MOCK_PRODUCTS[5], quantity: 1 }, { product: MOCK_PRODUCTS[6], quantity: 2 }],
    total: 1097, status: 'shipped',
    shippingAddress: { street: '12 Park Street', city: 'Kolkata', state: 'West Bengal', zipCode: '700016', country: 'India' },
    paymentMethod: 'Credit Card', createdAt: '2026-05-20', updatedAt: '2026-05-22',
  },
];
