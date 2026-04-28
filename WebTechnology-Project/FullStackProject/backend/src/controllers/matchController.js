const { body } = require('express-validator');
const Match = require('../models/Match');
const LostItem = require('../models/LostItem');
const FoundItem = require('../models/FoundItem');
const Notification = require('../models/Notification');
const { validateRequest, paginationMeta } = require('../utils/helpers');
const { getIO } = require('../config/socket');

const matchRules = [
  body('lost_item_id').isInt({ min: 1 }).withMessage('Valid lost_item_id required.'),
  body('found_item_id').isInt({ min: 1 }).withMessage('Valid found_item_id required.'),
];

// POST /api/matches — request a match
async function requestMatch(req, res, next) {
  try {
    validateRequest(req);
    const { lost_item_id, found_item_id } = req.body;

    const lostItem  = await LostItem.findById(lost_item_id);
    const foundItem = await FoundItem.findById(found_item_id);

    if (!lostItem)  return res.status(404).json({ success: false, message: 'Lost item not found.' });
    if (!foundItem) return res.status(404).json({ success: false, message: 'Found item not found.' });

    const matchId = await Match.create({ lost_item_id, found_item_id, requested_by: req.user.id });
    const match   = await Match.findById(matchId);

    // Notify the owner of the lost item
    const notifMsg = `Someone requested a match for your lost item "${lostItem.title}".`;
    await Notification.create({ user_id: lostItem.user_id, message: notifMsg, type: 'match_request' });

    try {
      const io = getIO();
      // Emit to lost item owner's personal room
      io.to(`user_${lostItem.user_id}`).emit('match_request', {
        matchId,
        lostItemTitle: lostItem.title,
        foundItemTitle: foundItem.title,
        message: notifMsg,
      });
      // Also send generic notification event
      io.to(`user_${lostItem.user_id}`).emit('notification', { message: notifMsg, type: 'match_request' });
    } catch (_) {}

    return res.status(201).json({ success: true, message: 'Match request submitted.', data: match });
  } catch (err) {
    if (err.message.includes('already exists')) {
      return res.status(409).json({ success: false, message: err.message });
    }
    next(err);
  }
}

// GET /api/matches — list matches for current user (or all for admin)
async function getMatches(req, res, next) {
  try {
    if (req.user.role === 'admin') {
      const page  = Math.max(1, parseInt(req.query.page)  || 1);
      const limit = Math.min(50, parseInt(req.query.limit) || 20);
      const { rows, total } = await Match.getAll({ status: req.query.status, page, limit });
      return res.json({ success: true, data: rows, pagination: paginationMeta(total, page, limit) });
    }
    const rows = await Match.getByUser(req.user.id);
    return res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

// PUT /api/matches/:id — admin approves or rejects
async function updateMatch(req, res, next) {
  try {
    const { status, admin_note } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Status must be approved or rejected.' });
    }

    const match = await Match.findById(req.params.id);
    if (!match) return res.status(404).json({ success: false, message: 'Match not found.' });

    await Match.updateStatus(req.params.id, { status, admin_note });

    // If approved: update item statuses
    if (status === 'approved') {
      await LostItem.update(match.lost_item_id,   { status: 'matched' });
      await FoundItem.update(match.found_item_id, { status: 'claimed' });
    }

    // Notify the requester
    const verb    = status === 'approved' ? 'approved' : 'rejected';
    const notifMsg = `Your match request for "${match.lost_title}" has been ${verb}.${admin_note ? ' Note: ' + admin_note : ''}`;
    await Notification.create({ user_id: match.requested_by, message: notifMsg, type: 'claim_approved' });

    try {
      const io = getIO();
      io.to(`user_${match.requested_by}`).emit('match_status_update', { matchId: match.id, status, message: notifMsg });
      io.to(`user_${match.requested_by}`).emit('notification', { message: notifMsg, type: 'claim_approved' });
    } catch (_) {}

    const updated = await Match.findById(req.params.id);
    return res.json({ success: true, message: `Match ${verb}.`, data: updated });
  } catch (err) {
    next(err);
  }
}

module.exports = { requestMatch, getMatches, updateMatch, matchRules };
