import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function TransactionForm() {
  const { id } = useParams(); // exists only when editing
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);

  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const categoryRes = await api.get('/categories');
        const tagRes = await api.get('/tags');
        setCategories(categoryRes.data);
        setTags(tagRes.data);

        // Editing: fill the form with the saved values
        if (id) {
          const res = await api.get(`/transactions/${id}`);
          setTitle(res.data.title);
          setAmount(res.data.amount);
          setType(res.data.type);
          setCategory(res.data.category);
          setDate(res.data.date);
          setDescription(res.data.description || '');
          setSelectedTags(res.data.tags);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Cannot load data');
      }
    };
    loadData();
  }, [id]);

  // Add the tag, or remove it if already selected
  const toggleTag = (tagId) => {
    if (selectedTags.includes(tagId)) {
      setSelectedTags(selectedTags.filter((t) => t !== tagId));
    } else {
      setSelectedTags([...selectedTags, tagId]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { title, amount, type, category, date, description, tags: selectedTags };
    try {
      setError('');
      if (id) {
        await api.put(`/transactions/${id}`, data);
      } else {
        await api.post('/transactions', data);
      }
      navigate('/transactions');
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot save');
    }
  };

  return (
    <div className="card">
      <h2>{id ? 'Edit transaction' : 'New transaction'}</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input
          type="number"
          step="any"
          min="0"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setCategory(''); // the old category has the other type
          }}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} required>
          <option value="">Choose a category</option>
          {categories
            .filter((c) => c.type === type)
            .map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
        </select>
        <input placeholder="Date (YYYY-MM-DD)" value={date} onChange={(e) => setDate(e.target.value)} required />
        <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />

        <div>
          {tags.map((tag) => (
            <button type="button" key={tag._id} onClick={() => toggleTag(tag._id)}>
              {selectedTags.includes(tag._id) ? '✓ ' : ''}{tag.name}
            </button>
          ))}
        </div>

        <button type="submit">Save</button>
      </form>
    </div>
  );
}