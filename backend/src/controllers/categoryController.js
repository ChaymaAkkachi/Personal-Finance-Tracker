const Category = require('../models/categoryModel');
const Transaction = require('../models/transactionModel');
const Budget = require('../models/budgetModel');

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

// GET /api/categories (only mine)
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ user: req.user._id });
    res.status(200).json(categories);
  } catch (err) {
    sendError(res, err);
  }
};

// POST /api/categories
const createCategory = async (req, res) => {
  try {
    const { name, type } = req.body;
    if (!name || !type) {
      return res.status(400).json({ message: 'Name and type are required' });
    }
    // The owner comes from the token, not from the body
    const category = await Category.create({ name, type, user: req.user._id });
    res.status(201).json(category);
  } catch (err) {
    sendError(res, err);
  }
};

// PUT /api/categories/:id (rename)
const updateCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    if (category.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'This category is not yours' });
    }
    category.name = req.body.name || category.name;
    await category.save();
    res.status(200).json(category);
  } catch (err) {
    sendError(res, err);
  }
};

// DELETE /api/categories/:id
const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    if (category.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'This category is not yours' });
    }
    // Do not delete a category that is still used
    const transaction = await Transaction.findOne({ category: category._id });
    const budget = await Budget.findOne({ category: category._id });
    if (transaction || budget) {
      return res.status(400).json({ message: 'This category is still used' });
    }
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Category deleted' });
  } catch (err) {
    sendError(res, err);
  }
};

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };