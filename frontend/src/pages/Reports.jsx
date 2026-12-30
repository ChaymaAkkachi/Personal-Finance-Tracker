import { useState } from 'react';
import api from '../services/api';
import TransactionList from '../components/TransactionList';

export default function Reports() {
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState(''); // empty until a report is shown
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setTitle('');
      setLoading(true);
      // The backend keeps only this month
      const res = await api.get(`/transactions?month=${month}&year=${year}`);
      setTransactions(res.data);
      setTitle(`Report for ${month}/${year}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot load report');
    } finally {
      setLoading(false);
    }
  };

  const getTotal = (type) => {
    return transactions
      .filter((t) => t.type === type)
      .reduce((total, t) => total + t.amount, 0);
  };

  return (
    <div>
      <div className="card">
        <h2>Monthly report</h2>
        <form onSubmit={handleSubmit}>
          <input type="number" min="1" max="12" placeholder="Month" value={month}
            onChange={(e) => setMonth(e.target.value)} required />
          <input type="number" min="2000" placeholder="Year" value={year}
            onChange={(e) => setYear(e.target.value)} required />
          <button type="submit">Show report</button>
        </form>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
      </div>

      {title && (
        <div className="card">
          <h3>{title}</h3>
          <p>Income: <span className="income">{getTotal('income')}</span></p>
          <p>Expenses: <span className="expense">{getTotal('expense')}</span></p>
          <p>Balance: {getTotal('income') - getTotal('expense')}</p>
          <TransactionList transactions={transactions} />
        </div>
      )}
    </div>
  );
}