import mongoose from 'mongoose';

let connectionPromise = null;

// Netlify Functions reuse warm containers, so we cache the connection promise
// instead of reconnecting on every request. Locally this just connects once.
export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;

  if (!connectionPromise) {
    if (!process.env.MONGODB_URI) {
      throw new Error(
        'MONGODB_URI is not set. Add it to server/.env for local dev, or to your Netlify site\'s environment variables for production.'
      );
    }
    connectionPromise = mongoose.connect(process.env.MONGODB_URI);
  }

  await connectionPromise;
  return mongoose.connection;
};
