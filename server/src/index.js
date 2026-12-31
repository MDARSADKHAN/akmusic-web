require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const { connectDB, getDbMode } = require('./config/db');
const servicesRouter = require('./routes/services');
const classesRouter = require('./routes/classes');
const enquiriesRouter = require('./routes/enquiries');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true,
  })
);
app.use(express.json({ limit: '1mb' }));

// Health check & studio metadata
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    brand: 'akmusic.com',
    database: getDbMode(),
    address: 'Chota Bhagara, Porvanchal Chauraha, Prayagraj 211002',
    contacts: ['7021699393', '9454220102'],
    timestamp: new Date().toISOString(),
  });
});

// Core REST routes
app.use('/api/services', servicesRouter);
app.use('/api/classes', classesRouter);
app.use('/api/enquiries', enquiriesRouter);

// Serve built React frontend in production if present
const clientDist = path.join(__dirname, '..', '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    return res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` });
});

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`[akmusic] Server running at http://localhost:${PORT}`);
    console.log(`[akmusic] Database mode: ${getDbMode()}`);
  });
}

start();
