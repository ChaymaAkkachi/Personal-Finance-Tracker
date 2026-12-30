const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0, 'Amount cannot be negative']
    },
    type: {
      type: String,
      enum: ['income', 'expense'],
      required: [true, 'Type is required']
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required']
    },
    // Text date, for example 2026-12-30
    date: {
      type: String,
      required: [true, 'Date is required'],
      match: [/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD']
    },
    description: {
      type: String,
      trim: true
    },
    // The owner of this transaction
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required']
    },
    // N:N relation: an array of tag ids
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tag' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transaction', transactionSchema);