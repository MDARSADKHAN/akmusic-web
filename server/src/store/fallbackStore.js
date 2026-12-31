const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FALLBACK_FILE = path.join(__dirname, '..', 'data', 'enquiries-fallback.json');

function ensureFile() {
  if (!fs.existsSync(FALLBACK_FILE)) {
    fs.mkdirSync(path.dirname(FALLBACK_FILE), { recursive: true });
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

function readEnquiries() {
  ensureFile();
  try {
    const raw = fs.readFileSync(FALLBACK_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeEnquiries(items) {
  ensureFile();
  fs.writeFileSync(FALLBACK_FILE, JSON.stringify(items, null, 2), 'utf8');
}

function listEnquiries() {
  return readEnquiries().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function createEnquiry(payload) {
  const items = readEnquiries();
  const now = new Date().toISOString();
  const doc = {
    _id: crypto.randomUUID(),
    type: payload.type || 'class',
    name: payload.name,
    phone: payload.phone,
    email: payload.email || '',
    interest: payload.interest,
    preferredBatch: payload.preferredBatch || 'Evening Batch',
    preferredDate: payload.preferredDate || '',
    budget: payload.budget || '',
    message: payload.message || '',
    status: 'new',
    createdAt: now,
    updatedAt: now,
  };
  items.unshift(doc);
  writeEnquiries(items);
  return doc;
}

function updateEnquiryStatus(id, status) {
  const items = readEnquiries();
  const idx = items.findIndex((item) => item._id === id);
  if (idx === -1) return null;
  items[idx].status = status;
  items[idx].updatedAt = new Date().toISOString();
  writeEnquiries(items);
  return items[idx];
}

function deleteEnquiry(id) {
  const items = readEnquiries();
  const next = items.filter((item) => item._id !== id);
  if (next.length === items.length) return false;
  writeEnquiries(next);
  return true;
}

module.exports = {
  listEnquiries,
  createEnquiry,
  updateEnquiryStatus,
  deleteEnquiry,
};
