import mongoose from 'mongoose';

let isConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    console.warn('[MongoDB] MONGODB_URI is not set in backend/.env — running with database disconnected.');
    isConnected = false;
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });
    isConnected = true;
    console.log(`[MongoDB] Connected to ${mongoose.connection.host}/${mongoose.connection.name}`);

    mongoose.connection.on('disconnected', () => {
      isConnected = false;
      console.warn('[MongoDB] Disconnected');
    });
    mongoose.connection.on('reconnected', () => {
      isConnected = true;
      console.log('[MongoDB] Reconnected');
    });
    return true;
  } catch (err) {
    isConnected = false;
    console.error('[MongoDB] Connection error:', err.message);
    return false;
  }
}

export function getDBStatus() {
  return isConnected && mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
}
