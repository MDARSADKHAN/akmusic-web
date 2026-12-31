const express = require('express');
const mongoose = require('mongoose');
const Enquiry = require('../models/Enquiry');
const { isMongoReady } = require('../config/db');
const fallbackStore = require('../store/fallbackStore');

const router = express.Router();

function sanitizeEnquiryInput(body = {}) {
  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').replace(/[^\d+\s-]/g, '').trim();
  const interest = String(body.interest || '').trim();
  const type = ['class', 'service', 'general'].includes(body.type) ? body.type : 'class';
  const email = String(body.email || '').trim().toLowerCase();
  const preferredBatch = String(body.preferredBatch || 'Evening Batch').trim();
  const preferredDate = String(body.preferredDate || '').trim();
  const budget = String(body.budget || '').trim();
  const message = String(body.message || '').trim().slice(0, 1000);

  if (name.length < 2) {
    return { error: 'Please enter your full name (at least 2 characters).' };
  }
  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 10) {
    return { error: 'Please enter a valid 10-digit mobile or WhatsApp number.' };
  }
  if (!interest) {
    return { error: 'Please select a service or music class.' };
  }

  return {
    data: {
      type,
      name: name.slice(0, 120),
      phone: phone.slice(0, 20),
      email,
      interest: interest.slice(0, 120),
      preferredBatch: preferredBatch.slice(0, 80),
      preferredDate: preferredDate.slice(0, 40),
      budget: budget.slice(0, 60),
      message,
    },
  };
}

router.get('/', async (_req, res) => {
  try {
    if (isMongoReady()) {
      const items = await Enquiry.find().sort({ createdAt: -1 }).limit(100).lean();
      return res.json({ source: 'mongodb', data: items });
    }
    return res.json({ source: 'local-fallback', data: fallbackStore.listEnquiries() });
  } catch (err) {
    console.error('GET /api/enquiries error:', err);
    return res.status(500).json({ error: 'Unable to fetch enquiries.' });
  }
});

router.post('/', async (req, res) => {
  const result = sanitizeEnquiryInput(req.body);
  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  try {
    if (isMongoReady()) {
      const saved = await Enquiry.create(result.data);
      return res.status(201).json({
        source: 'mongodb',
        message: 'Enquiry saved successfully. Our studio team will call or WhatsApp you shortly.',
        data: saved,
      });
    }

    const saved = fallbackStore.createEnquiry(result.data);
    return res.status(201).json({
      source: 'local-fallback',
      message: 'Enquiry saved locally. Connect MongoDB for cloud/DB storage.',
      data: saved,
    });
  } catch (err) {
    console.error('POST /api/enquiries error:', err);
    return res.status(500).json({ error: 'Failed to save your enquiry. Please try again.' });
  }
});

router.patch('/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};

  if (!['new', 'contacted', 'confirmed'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }

  try {
    if (isMongoReady()) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid enquiry ID.' });
      }
      const updated = await Enquiry.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      ).lean();
      if (!updated) return res.status(404).json({ error: 'Enquiry not found.' });
      return res.json({ source: 'mongodb', data: updated });
    }

    const updated = fallbackStore.updateEnquiryStatus(id, status);
    if (!updated) return res.status(404).json({ error: 'Enquiry not found.' });
    return res.json({ source: 'local-fallback', data: updated });
  } catch (err) {
    console.error('PATCH /api/enquiries/:id/status error:', err);
    return res.status(500).json({ error: 'Failed to update enquiry status.' });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    if (isMongoReady()) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid enquiry ID.' });
      }
      const deleted = await Enquiry.findByIdAndDelete(id).lean();
      if (!deleted) return res.status(404).json({ error: 'Enquiry not found.' });
      return res.json({ source: 'mongodb', deletedId: id });
    }

    const ok = fallbackStore.deleteEnquiry(id);
    if (!ok) return res.status(404).json({ error: 'Enquiry not found.' });
    return res.json({ source: 'local-fallback', deletedId: id });
  } catch (err) {
    console.error('DELETE /api/enquiries/:id error:', err);
    return res.status(500).json({ error: 'Failed to delete enquiry.' });
  }
});

module.exports = router;
