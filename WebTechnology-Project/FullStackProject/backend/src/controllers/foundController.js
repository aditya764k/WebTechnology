const { body } = require('express-validator');
const FoundItem = require('../models/FoundItem');
const Notification = require('../models/Notification');
const { validateRequest, paginationMeta } = require('../utils/helpers');
const { getIO } = require('../config/socket');

const itemRules = [
  body('title').trim().notEmpty().withMessage('Title is required.'),
  body('category').isIn(['electronics','clothing','stationery','id_card','keys','other']).withMessage('Invalid category.'),
  body('date_found').isDate().withMessage('Valid date is required.'),
];

// GET /api/found
async function getAll(req, res, next) {
  try {
    const { category, status, search, startDate, endDate } = req.query;
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 12);

    const { rows, total } = await FoundItem.getAll({ category, status, search, startDate, endDate, page, limit });
    return res.json({
      success: true,
      data: rows,
      pagination: paginationMeta(total, page, limit),
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/found/:id
async function getOne(req, res, next) {
  try {
    const item = await FoundItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Found item not found.' });
    return res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
}

// POST /api/found
async function create(req, res, next) {
  try {
    validateRequest(req);
    const { title, description, category, location_found, date_found } = req.body;
    const image_url = req.file ? req.file.filename : null;

    const id = await FoundItem.create({
      user_id: req.user.id,
      title, description, category, location_found, date_found, image_url,
    });

    const item = await FoundItem.findById(id);

    // Emit real-time event to all connected clients
    try {
      const io = getIO();
      io.emit('new_found_item', {
        id: item.id,
        title: item.title,
        category: item.category,
        location_found: item.location_found,
        created_at: item.created_at,
      });
    } catch (_) { /* socket not critical */ }

    return res.status(201).json({ success: true, message: 'Found item reported.', data: item });
  } catch (err) {
    next(err);
  }
}

// PUT /api/found/:id
async function update(req, res, next) {
  try {
    const item = await FoundItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Found item not found.' });

    if (item.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Forbidden.' });
    }

    const { title, description, category, location_found, date_found, status } = req.body;
    const image_url = req.file ? req.file.filename : undefined;

    await FoundItem.update(req.params.id, { title, description, category, location_found, date_found, status, image_url });
    const updated = await FoundItem.findById(req.params.id);
    return res.json({ success: true, message: 'Found item updated.', data: updated });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/found/:id  (soft delete)
async function remove(req, res, next) {
  try {
    const item = await FoundItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Found item not found.' });

    if (item.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Forbidden.' });
    }

    await FoundItem.softDelete(req.params.id);
    return res.json({ success: true, message: 'Found item removed.' });
  } catch (err) {
    next(err);
  }
}

// GET /api/found/me
async function getMy(req, res, next) {
  try {
    const rows = await FoundItem.findByUser(req.user.id);
    return res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getOne, create, update, remove, getMy, itemRules };
