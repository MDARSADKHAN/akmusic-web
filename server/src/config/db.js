const mongoose = require('mongoose');

let dbMode = 'connecting';

async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/akmusic';

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    dbMode = 'mongodb';
    console.log(`[akmusic] MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (err) {
    dbMode = 'local-json-fallback';
    console.warn(`[akmusic] MongoDB not reachable (${err.message}).`);
    console.warn('[akmusic] Running with local JSON persistence until MongoDB is available.');
  }

  mongoose.connection.on('disconnected', () => {
    if (dbMode === 'mongodb') {
      dbMode = 'local-json-fallback';
      console.warn('[akmusic] MongoDB disconnected — switched to local fallback mode.');
    }
  });

  mongoose.connection.on('reconnected', () => {
    dbMode = 'mongodb';
    console.log('[akmusic] MongoDB reconnected.');
  });

  return dbMode;
}

function getDbMode() {
  return mongoose.connection.readyState === 1 ? 'mongodb' : 'local-json-fallback';
}

function isMongoReady() {
  return mongoose.connection.readyState === 1;
}

module.exports = { connectDB, getDbMode, isMongoReady };
