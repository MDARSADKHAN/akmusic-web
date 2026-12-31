require('dotenv').config();

const mongoose = require('mongoose');
const Service = require('./models/Service');
const MusicClass = require('./models/MusicClass');
const { DEFAULT_SERVICES, DEFAULT_CLASSES } = require('./data/defaultData');

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/akmusic';

  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not set.');
  }

  await mongoose.connect(uri);

  console.log(
    `Connected to MongoDB: ${mongoose.connection.host}/${mongoose.connection.name}`
  );

  for (const service of DEFAULT_SERVICES) {
    await Service.findOneAndUpdate(
      { slug: service.slug },
      service,
      { upsert: true, new: true }
    );
  }

  console.log(`Seeded ${DEFAULT_SERVICES.length} studio services.`);

  for (const course of DEFAULT_CLASSES) {
    await MusicClass.findOneAndUpdate(
      { slug: course.slug },
      course,
      { upsert: true, new: true }
    );
  }

  console.log(`Seeded ${DEFAULT_CLASSES.length} music classes.`);

  await mongoose.disconnect();

  console.log('Seed completed cleanly.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});