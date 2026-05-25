import mongoose from 'mongoose';

const MONGODB_URI = 'mongodb+srv://mcms:Mcms%402026@mcms-cluster.v3eggbd.mongodb.net/garmi-marketplace?retryWrites=true&w=majority&appName=mcms-cluster';

// ── Schemas ─────────────────────────────────────────────────────────────────
const VendorSchema = new mongoose.Schema({ userId: String, storeName: String, description: String, logo: String, banner: String, category: String, status: String, rating: Number, totalSales: Number, totalProducts: Number, address: String, phone: String, email: String }, { timestamps: true });
const ProductSchema = new mongoose.Schema({ vendorId: String, vendorName: String, name: String, description: String, price: Number, comparePrice: Number, images: [String], category: String, tags: [String], stock: Number, status: String, rating: Number, reviewCount: Number }, { timestamps: true });
const OrderSchema = new mongoose.Schema({ customerId: String, customerName: String, customerEmail: String, vendorId: String, vendorName: String, items: mongoose.Schema.Types.Mixed, total: Number, status: String, shippingAddress: mongoose.Schema.Types.Mixed, paymentMethod: String }, { timestamps: true });

const Vendor = mongoose.models.Vendor || mongoose.model('Vendor', VendorSchema);
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
const Order = mongoose.models.Order || mongoose.model('Order', OrderSchema);

// ── Data ─────────────────────────────────────────────────────────────────────
const vendors = [
  { userId:'u2', storeName:'Darjeeling Tea House', description:'Premium teas sourced directly from the hills of Darjeeling and Assam. Family-run since 1982.', logo:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop', banner:'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1200&h=400&fit=crop', category:'Food & Beverages', status:'approved', rating:4.8, totalSales:1240, totalProducts:18, address:'Darjeeling, West Bengal', phone:'+91 98300 11223', email:'ravi@teahouse.in' },
  { userId:'u3', storeName:'Silk Route Textiles', description:'Handwoven sarees, dupattas and fabrics from Varanasi artisans. Authentic Banarasi silk.', logo:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop', banner:'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1200&h=400&fit=crop', category:'Fashion & Textiles', status:'approved', rating:4.6, totalSales:870, totalProducts:34, address:'Varanasi, Uttar Pradesh', phone:'+91 94150 55678', email:'priya@silkroute.in' },
  { userId:'u4', storeName:'Spice Garden', description:"Organic spices and masalas from Kerala's lush farms. No additives, just pure flavour.", logo:'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200&h=200&fit=crop', banner:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=400&fit=crop', category:'Food & Beverages', status:'approved', rating:4.9, totalSales:2100, totalProducts:26, address:'Kochi, Kerala', phone:'+91 99470 33456', email:'arjun@spicegarden.in' },
  { userId:'u6', storeName:'Rajasthani Handicrafts', description:'Traditional Rajasthani art — block prints, pottery, and home décor by local artisans.', logo:'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=200&h=200&fit=crop', banner:'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=1200&h=400&fit=crop', category:'Arts & Crafts', status:'approved', rating:4.7, totalSales:640, totalProducts:52, address:'Jaipur, Rajasthan', phone:'+91 98290 77890', email:'vikram@handicrafts.in' },
  { userId:'u5', storeName:'Himalayan Honey Co.', description:'Wild-harvested honey from the Himalayan foothills. Certified organic and raw.', logo:'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200&h=200&fit=crop', banner:'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=1200&h=400&fit=crop', category:'Food & Beverages', status:'pending', rating:0, totalSales:0, totalProducts:5, address:'Shimla, Himachal Pradesh', phone:'+91 94180 22345', email:'honey@himalayan.in' },
];

const products = [
  { vendorId:'v1', vendorName:'Darjeeling Tea House', name:'First Flush Darjeeling Tea', description:'The champagne of teas. Light, floral and exquisitely smooth.', price:649, comparePrice:899, images:['https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&h=600&fit=crop'], category:'Tea', tags:['darjeeling','first-flush','premium','organic'], stock:200, status:'active', rating:4.9, reviewCount:128 },
  { vendorId:'v1', vendorName:'Darjeeling Tea House', name:'Assam CTC Breakfast Blend', description:'Bold, malty and full-bodied. Perfect with milk and sugar for a hearty morning chai.', price:299, comparePrice:399, images:['https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop'], category:'Tea', tags:['assam','ctc','breakfast','strong'], stock:450, status:'active', rating:4.7, reviewCount:214 },
  { vendorId:'v1', vendorName:'Darjeeling Tea House', name:'Green Tulsi Herbal Infusion', description:'Caffeine-free blend of green tea and holy basil. Calming and immunity-boosting.', price:449, images:['https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&h=600&fit=crop'], category:'Herbal Tea', tags:['tulsi','green-tea','herbal','wellness'], stock:120, status:'active', rating:4.8, reviewCount:76 },
  { vendorId:'v2', vendorName:'Silk Route Textiles', name:'Banarasi Silk Saree – Royal Blue', description:'Authentic Banarasi silk saree with intricate zari work. Hand-woven by master weavers.', price:8999, comparePrice:12999, images:['https://images.unsplash.com/photo-1610189019599-3f0c2a5c1b84?w=600&h=600&fit=crop'], category:'Sarees', tags:['banarasi','silk','zari','wedding'], stock:25, status:'active', rating:4.9, reviewCount:47 },
  { vendorId:'v2', vendorName:'Silk Route Textiles', name:'Cotton Chanderi Dupatta', description:'Lightweight Chanderi cotton dupatta with delicate golden border.', price:1299, comparePrice:1799, images:['https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop'], category:'Dupattas', tags:['chanderi','cotton','dupatta','lightweight'], stock:80, status:'active', rating:4.5, reviewCount:33 },
  { vendorId:'v3', vendorName:'Spice Garden', name:'Kerala Pepper – Premium Grade', description:'Sun-dried black pepper from the Malabar coast. The king of spices at its finest.', price:399, comparePrice:549, images:['https://images.unsplash.com/photo-1599690925058-90e1a0b56154?w=600&h=600&fit=crop'], category:'Spices', tags:['pepper','black-pepper','kerala','organic'], stock:350, status:'active', rating:4.9, reviewCount:189 },
  { vendorId:'v3', vendorName:'Spice Garden', name:'Garam Masala Blend – Artisan', description:'12-spice blend slow-roasted and ground fresh. No fillers, no colour additives.', price:349, comparePrice:499, images:['https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=600&fit=crop'], category:'Spice Blends', tags:['garam-masala','blend','artisan','no-additives'], stock:200, status:'active', rating:4.8, reviewCount:142 },
  { vendorId:'v3', vendorName:'Spice Garden', name:'Kashmiri Red Chilli Powder', description:'Vibrant red colour with mild heat. Gives dishes that rich restaurant-style colour.', price:279, images:['https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&h=600&fit=crop'], category:'Spices', tags:['chilli','kashmiri','mild','colour'], stock:300, status:'active', rating:4.7, reviewCount:98 },
  { vendorId:'v4', vendorName:'Rajasthani Handicrafts', name:'Blue Pottery Serving Bowl Set', description:'Set of 4 hand-painted blue pottery bowls from Jaipur. Food-safe glaze.', price:1499, comparePrice:1999, images:['https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=600&fit=crop'], category:'Home Décor', tags:['blue-pottery','jaipur','handmade','bowl'], stock:45, status:'active', rating:4.8, reviewCount:62 },
  { vendorId:'v4', vendorName:'Rajasthani Handicrafts', name:'Block Print Bed Cover – Indigo', description:'Hand block-printed cotton bed cover in traditional Bagru indigo print. 90"×108".', price:2299, comparePrice:3199, images:['https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&h=600&fit=crop'], category:'Home Textiles', tags:['block-print','indigo','bagru','cotton'], stock:30, status:'active', rating:4.7, reviewCount:41 },
  { vendorId:'v4', vendorName:'Rajasthani Handicrafts', name:'Camel Leather Mojari – Handstitched', description:'Traditional Rajasthani mojari in camel leather. Hand-embroidered with thread and mirror work.', price:1799, comparePrice:2499, images:['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop'], category:'Footwear', tags:['mojari','leather','handmade','traditional'], stock:60, status:'active', rating:4.6, reviewCount:28 },
];

// ── Seed ─────────────────────────────────────────────────────────────────────
async function seed() {
  console.log('Connecting to MongoDB Atlas...');
  await mongoose.connect(MONGODB_URI);
  console.log('Connected!');

  console.log('Clearing existing data...');
  await Promise.all([Vendor.deleteMany({}), Product.deleteMany({}), Order.deleteMany({})]);

  console.log('Inserting vendors...');
  const v = await Vendor.insertMany(vendors);
  console.log(`  ✓ ${v.length} vendors`);

  console.log('Inserting products...');
  const p = await Product.insertMany(products);
  console.log(`  ✓ ${p.length} products`);

  console.log('\n✅ Seed complete!');
  await mongoose.disconnect();
}

seed().catch((e) => { console.error('Seed failed:', e); process.exit(1); });
