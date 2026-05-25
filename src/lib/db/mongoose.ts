import mongoose from 'mongoose';

// Cache connection across hot-reloads in dev
const cached = global as typeof global & {
  mongoose?: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
};

if (!cached.mongoose) cached.mongoose = { conn: null, promise: null };

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI environment variable is not set');

  if (cached.mongoose!.conn) return cached.mongoose!.conn;

  if (!cached.mongoose!.promise) {
    cached.mongoose!.promise = mongoose.connect(uri, { bufferCommands: false });
  }

  cached.mongoose!.conn = await cached.mongoose!.promise;
  return cached.mongoose!.conn;
}
