const Transaction = require('../models/transactionModel');
const Category = require('../models/categoryModel');
const Tag = require('../models/tagModel');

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

// Return an error message if the data is not valid, or null if it is
const checkData = async (body, userId) => {
  const { title, amount, type, category, date, tags = [] } = body;
  if (!title || amount === undefined || !type || !category || !date) {
    return 'Title, amount, type, category and date are required';
  }

  // The category must be mine and have the same type
  const myCategory = await Category.findOne({ _id: category, user: userId });
  if (!myCategory || myCategory.type !== type) {
    return 'Invalid category';
  }

  // Every tag must be one of my tags
  const myTags = await Tag.find({ user: userId });
  const allMine = tags.every((id) => myTags.some((tag) => tag._id.toString() === id));
  if (!allMine) {
    return 'Invalid tag';
  }

  return null;
};

// GET /api/transactions  or  /api/transactions?month=12&year=2026
const getTransactions = async (req, res) => {
  try {
    let transactions = await Transaction.find({ user: req.user._id })
      .populate('category', 'name type')
      .populate('tags', 'name');

    // Monthly report: keep one month only
    const { month, year } = req.query;
    if (month && year) {
      transactions = transactions.filter((t) => {
        const parts = t.date.split('-'); // ['2026', '12', '30']
        return Number(parts[0]) === Number(year) && Number(parts[1]) === Number(month);
      });
    }

    res.status(200).json(transactions);
  } catch (err) {
    sendError(res, err);
  }
};

// GET /api/transactions/:id
const getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    if (transaction.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'This transaction is not yours' });
    }
    res.status(200).json(transaction);
  } catch (err) {
    sendError(res, err);
  }
};

// POST /api/transactions
const createTransaction = async (req, res) => {
  try {
    const error = await checkData(req.body, req.user._id);
    if (error) {
      return res.status(400).json({ message: error });
    }
    const { title, amount, type, category, date, description, tags } = req.body;
    const transaction = await Transaction.create({
      title, amount, type, category, date, description, tags,
      user: req.user._id
    });
    res.status(201).json(transaction);
  } catch (err) {
    sendError(res, err);
  }
};

// PUT /api/transactions/:id (send all the fields)
const updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    if (transaction.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'This transaction is not yours' });
    }
    const error = await checkData(req.body, req.user._id);
    if (error) {
      return res.status(400).json({ message: error });
    }
    const { title, amount, type, category, date, description, tags } = req.body;
    transaction.title = title;
    transaction.amount = amount;
    transaction.type = type;
    transaction.category = category;
    transaction.date = date;
    transaction.description = description;
    transaction.tags = tags;
    await transaction.save();
    res.status(200).json(transaction);
  } catch (err) {
    sendError(res, err);
  }
};

// DELETE /api/transactions/:id
const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    if (transaction.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'This transaction is not yours' });
    }
    await Transaction.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Transaction deleted' });
  } catch (err) {
    sendError(res, err);
  }
};

module.exports = {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction
};