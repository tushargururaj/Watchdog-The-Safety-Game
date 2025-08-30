
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/watchdog';

const client = new MongoClient(uri);

let isConnected = false;
export async function getDb() {
  if (!isConnected) {
    await client.connect();
    isConnected = true;
  }
  return client.db('watchdog');
}

// Example: Fetch all reports
export async function getReports() {
  const db = await getDb();
  return db.collection('reports').find({}).toArray();
}

// Example: Fetch all users
export async function getUsers() {
  const db = await getDb();
  return db.collection('users').find({}).toArray();
}

// Add more methods for badges, validations, etc. as needed
