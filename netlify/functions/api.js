import serverless from 'serverless-http';
import app from '../../server/app.js';

// The app itself connects to MongoDB (and seeds it if empty) on the first
// request of each cold start — see server/app.js for that middleware.
export const handler = serverless(app);
