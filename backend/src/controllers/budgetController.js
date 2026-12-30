const Budget = require('../models/budgetModel');
const Category = require('../models/categoryModel');

// Send the right status code for an error
const sendError = (res, err) => {
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid value' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  res.status(500).json({ message: err.message });
};

// GET /api/budgets (only mine)
const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ user: req.user._id }).populate('category', 'name');
    res.status(200).json(budgets);
  } catch (err) {
    sendError(res, err);
  }
};

// POST /api/budgets
const createBudget = async (req, res) => {
  try {
    const { amount, month, year, category } = req.body;
    if (amount === undefined || !month || !year || !category) {
      return res.status(400).json({ message: 'Amount, month, year and category are required' });
    }

    // A budget is only for one of my expense categories
    const myCategory = await Category.findOne({ _id: category, user: req.user._id });
    if (!myCategory || myCategory.type !== 'expense') {
      return res.status(400).json({ message: 'Invalid category' });
    }

    // Only one budget per category and month
    const exists = await Budget.findOne({ user: req.user._id, category, month, year });
    if (exists) {
      return res.status(409).json({ message: 'This budget already exists' });
    }

    const budget = await Budget.create({ amount, month, year, category, user: req.user._id });
    res.status(201).json(budget);
  } catch (err) {
    sendError(res, err);
  }
};

// PUT /api/budgets/:id (change the amount)
const updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);
    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }
    if (budget.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'This budget is not yours' });
    }
    if (req.body.amount === undefined) {
      return res.status(400).json({ message: 'Amount is required' });
    }
    budget.amount = req.body.amount;
    await budget.save();
    res.status(200).json(budget);
  } catch (err) {
    sendError(res, err);
  }
};

// DELETE /api/budgets/:id
const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);
    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }
    if (budget.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'This budget is not yours' });
    }
    await Budget.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Budget deleted' });
  } catch (err) {
    sendError(res, err);
  }
};

module.exports = { getBudgets, createBudget, updateBudget, deleteBudget };