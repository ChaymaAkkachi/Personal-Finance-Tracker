import { useState, useEffect } from 'react';
import api from '../services/api';
import BudgetCard from '../components/BudgetCard';

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form
  const [category, setCategory] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [amount, setAmount] = useState('');
  const [editId, setEditId] = useState(null);

  const loadData = async () => {
    try {
      const budgetRes = await api.get('/budgets');
      const categoryRes = await api.get('/categories');
      const transactionRes = await api.get('/transactions');
      setBudgets(budgetRes.data);
      setCategories(categoryRes.data);
      setTransactions(transactionRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot load budgets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Total expenses of this category during the budget's month
  const getSpent = (budget) => {
    return transactions
      .filter((t) => {
        const parts = t.date.split('-');
        return (
          t.type === 'expense' &&
          t.category?._id === budget.category?._id &&
          Number(parts[0]) === budget.year &&
          Number(parts[1]) === budget.month
        );
      })
      .reduce((total, t) => total + t.amount, 0);
  };

  const resetForm = () => {
    setCategory('');
    setMonth('');
    setYear('');
    setAmount('');
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      if (editId) {
        await api.put(`/budgets/${editId}`, { amount });
      } else {
        await api.post('/budgets', { amount, month, year, category });
      }
      resetForm();
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot save budget');
    }
  };

  const handleEdit = (budget) => {
    setEditId(budget._id);
    setCategory(budget.category?._id || '');
    setMonth(budget.month);
    setYear(budget.year);
    setAmount(budget.amount);
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await api.delete(`/budgets/${id}`);
      resetForm();
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot delete');
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <div className="card">
        <h2>Budgets</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <select value={category} onChange={(e) => setCategory(e.target.value)} disabled={editId !== null} required>
            <option value="">Choose a category</option>
            {categories
              .filter((c) => c.type === 'expense')
              .map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
          </select>
          <input type="number" min="1" max="12" placeholder="Month" value={month}
            onChange={(e) => setMonth(e.target.value)} disabled={editId !== null} required />
          <input type="number" min="2000" placeholder="Year" value={year}
            onChange={(e) => setYear(e.target.value)} disabled={editId !== null} required />
          <input type="number" step="any" min="0" placeholder="Amount" value={amount}
            onChange={(e) => setAmount(e.target.value)} required />
          <button type="submit">{editId ? 'Save' : 'Add'}</button>
        </form>
      </div>

      {budgets.map((budget) => (
        <BudgetCard
          key={budget._id}
          budget={budget}
          spent={getSpent(budget)}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}