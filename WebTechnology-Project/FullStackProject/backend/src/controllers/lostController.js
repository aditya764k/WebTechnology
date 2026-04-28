const { body } = require('express-validator');
const LostItem = require('../models/LostItem');
const Notification = require('../models/Notification');
const { validateRequest, paginationMeta, imageUrl } = require('../utils/helpers');
const { getIO } = require('../config/socket');

const itemRules = [
  body('title').trim().notEmpty().withMessage('Title is required.'),
  body('category').isIn(['electronics','clothing','stationery','id_card','keys','other']).withMessage('Invalid category.'),
  body('date_lost').isDate().withMessage('Valid date is required.'),
];

// GET /api/lost
async function getAll(req, res, next) {
  try {
    const { category, status, search, startDate, endDate } = req.query;
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 12);

    const { rows, total } = await LostItem.getAll({ category, status, search, startDate, endDate, page, limit });
    return res.json({
      success: true,
      data: rows,
      pagination: paginationMeta(total, page, limit),
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/lost/:id
async function getOne(req, res, next) {
  try {
    const item = await LostItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Lost item not found.' });
    return res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
}

// POST /api/lost
async function create(req, res, next) {
  try {
    validateRequest(req);
    const { title, description, category, location_lost, date_lost } = req.body;
    const image_url = req.file ? req.file.filename : null;

    const id = await LostItem.create({
      user_id: req.user.id,
      title, description, category, location_lost, date_lost, image_url,
    });

    const item = await LostItem.findById(id);
    return res.status(201).json({ success: true, message: 'Lost item reported.', data: item });
  } catch (err) {
    next(err);
  }
}

// PUT /api/lost/:id
async function update(req, res, next) {
  try {
    const item = await LostItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Lost item not found.' });

    // Owner or admin can edit
    if (item.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Forbidden.' });
    }

    const { title, description, category, location_lost, date_lost, status } = req.body;
    const image_url = req.file ? req.file.filename : undefined;

    await LostItem.update(req.params.id, { title, description, category, location_lost, date_lost, status, image_url });
    const updated = await LostItem.findById(req.params.id);
    return res.json({ success: true, message: 'Lost item updated.', data: updated });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/lost/:id  (soft delete)
async function remove(req, res, next) {
  try {
    const item = await LostItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Lost item not found.' });

    if (item.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Forbidden.' });
    }

    await LostItem.softDelete(req.params.id);
    return res.json({ success: true, message: 'Lost item removed.' });
  } catch (err) {
    next(err);
  }
}

// GET /api/lost/me
async function getMy(req, res, next) {
  try {
    const rows = await LostItem.findByUser(req.user.id);
    return res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getOne, create, update, remove, getMy, itemRules };
