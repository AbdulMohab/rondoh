import { MongoClient, type Db } from 'mongodb';

// One shared connection per server instance. Kept on globalThis so hot reloads reuse it.
const g = globalThis as unknown as { _rondoh?: Promise<Db> };

async function connect(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set. See README.md.');
  const client = await new MongoClient(uri, { maxPoolSize: 5, serverSelectionTimeoutMS: 6000 }).connect();
  const db = client.db(process.env.MONGODB_DB || 'rondoh');
  await Promise.all([
    db.collection('orders').createIndex({ code: 1 }, { unique: true }),
    db.collection('orders').createIndex({ requestId: 1 }, { unique: true }),
    // demo shop: customer details are removed by the database after 30 days
    db.collection('orders').createIndex({ createdAt: 1 }, { expireAfterSeconds: 30 * 86400 }),
    db.collection('messages').createIndex({ createdAt: 1 }, { expireAfterSeconds: 30 * 86400 }),
    db.collection('limits').createIndex({ until: 1 }, { expireAfterSeconds: 0 }),
  ]);
  return db;
}

export function getDb(): Promise<Db> {
  g._rondoh ??= connect().catch((e) => { g._rondoh = undefined; throw e; });
  return g._rondoh;
}
