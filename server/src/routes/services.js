const express = require('express');
const Service = require('../models/Service');
const { isMongoReady } = require('../config/db');
const { DEFAULT_SERVICES } = require('../data/defaultData');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'all' ? { category } : {};

    if (isMongoReady()) {
      let services = await Service.find(filter).sort({ order: 1, createdAt: 1 }).lean();
      if (services.length === 0 && !category) {
        await Service.insertMany(DEFAULT_SERVICES);
        services = await Service.find(filter).sort({ order: 1, createdAt: 1 }).lean();
      }
      return res.json({ source: 'mongodb', data: services });
    }

    const filtered =
      category && category !== 'all'
        ? DEFAULT_SERVICES.filter((s) => s.category === category)
        : DEFAULT_SERVICES;

    return res.json({ source: 'local-fallback', data: filtered });
  } catch (err) {
    console.error('GET /api/services error:', err);
    return res.status(500).json({ error: 'Unable to load services.' });
  }
});

module.exports = router;
