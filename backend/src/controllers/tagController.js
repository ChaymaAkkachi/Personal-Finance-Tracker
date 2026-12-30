const Tag = require('../models/tagModel');
const Transaction = require('../models/transactionModel');

// Send the right status code for an error
const sendError = (res, err) => {
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid id' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  res.status(500).json({ message: err.message });
};

// GET /api/tags (only mine)
const getTags = async (req, res) => {
  try {
    const tags = await Tag.find({ user: req.user._id });
    res.status(200).json(tags);
  } catch (err) {
    sendError(res, err);
  }
};

// POST /api/tags
const createTag = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }
    const tag = await Tag.create({ name, user: req.user._id });
    res.status(201).json(tag);
  } catch (err) {
    sendError(res, err);
  }
};

// PUT /api/tags/:id
const updateTag = async (req, res) => {
  try {
    const tag = await Tag.findById(req.params.id);
    if (!tag) {
      return res.status(404).json({ message: 'Tag not found' });
    }
    if (tag.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'This tag is not yours' });
    }
    tag.name = req.body.name || tag.name;
    await tag.save();
    res.status(200).json(tag);
  } catch (err) {
    sendError(res, err);
  }
};

// DELETE /api/tags/:id
const deleteTag = async (req, res) => {
  try {
    const tag = await Tag.findById(req.params.id);
    if (!tag) {
      return res.status(404).json({ message: 'Tag not found' });
    }
    if (tag.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'This tag is not yours' });
    }
    // Do not delete a tag that a transaction still uses
    const transaction = await Transaction.findOne({ tags: tag._id });
    if (transaction) {
      return res.status(400).json({ message: 'This tag is still used' });
    }
    await Tag.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Tag deleted' });
  } catch (err) {
    sendError(res, err);
  }
};

module.exports = { getTags, createTag, updateTag, deleteTag };