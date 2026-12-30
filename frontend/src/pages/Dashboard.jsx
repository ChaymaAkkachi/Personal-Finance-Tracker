import { useState, useEffect } from 'react';
import api from '../services/api';
import TransactionList from '../components/TransactionList';

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await api.get('/transactions');
        setTransactions(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Cannot load data');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Add the amounts of one type: income or expense
  const getTotal = (type) => {
    return transactions
      .filter((t) => t.type === type)
      .reduce((total, t) => total + t.amount, 0);
  };

  const income = getTotal('income');
  const expenses = getTotal('expense');
  const balance = income - expenses;

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="card">
        <p>Income: <span className="income">{income}</span></p>
        <p>Expenses: <span className="expense">{expenses}</span></p>
        <p>Balance: <span className={balance >= 0 ? 'income' : 'expense'}>{balance}</span></p>
      </div>

      <div className="card">
        <h3>My transactions</h3>
        <TransactionList transactions={transactions} />
      </div>
    </div>
  );
}