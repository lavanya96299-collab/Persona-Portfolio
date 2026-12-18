import mongoose from 'mongoose';

/**
 * Establishes MongoDB connection using Mongoose.
 * @param {string} uri
 */
export async function connectDatabase(uri) {
  if (!uri) {
    throw new Error('MONGO_URI environment variable is not defined.');
  }

  mongoose.set('strictQuery', true);

  const conn = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 8000,
  });

  return conn;
}

/**
 * Returns human-readable Mongoose connection state.
 */
export function getDatabaseStatus() {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] || 'unknown';
}
