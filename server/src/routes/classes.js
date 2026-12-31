const express = require('express');
const MusicClass = require('../models/MusicClass');
const { isMongoReady } = require('../config/db');
const { DEFAULT_CLASSES } = require('../data/defaultData');

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    if (isMongoReady()) {
      let classes = await MusicClass.find().sort({ order: 1, createdAt: 1 }).lean();
      if (classes.length === 0) {
        await MusicClass.insertMany(DEFAULT_CLASSES);
        classes = await MusicClass.find().sort({ order: 1, createdAt: 1 }).lean();
      }
      return res.json({ source: 'mongodb', data: classes });
    }

    return res.json({ source: 'local-fallback', data: DEFAULT_CLASSES });
  } catch (err) {
    console.error('GET /api/classes error:', err);
    return res.status(500).json({ error: 'Unable to load music classes.' });
  }
});

module.exports = router;
