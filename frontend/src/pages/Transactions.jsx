import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import TransactionList from '../components/TransactionList';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      const res = await api.get('/transactions');
      setTransactions(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot load transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEdit = (transaction) => {
    navigate(`/transactions/${transaction._id}/edit`);
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await api.delete(`/transactions/${id}`);
      loadData(); // refresh the list
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot delete');
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="card">
      <h2>Transactions</h2>
      <Link to="/transactions/new">+ New transaction</Link>
      {error && <p className="error">{error}</p>}
      <TransactionList
        transactions={transactions}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}