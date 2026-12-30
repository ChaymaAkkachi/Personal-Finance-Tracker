import { useState, useEffect } from 'react';
import api from '../services/api';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Category form
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');
  const [editId, setEditId] = useState(null);

  // Tag form
  const [tagName, setTagName] = useState('');
  const [editTagId, setEditTagId] = useState(null);

  const loadData = async () => {
    try {
      const categoryRes = await api.get('/categories');
      const tagRes = await api.get('/tags');
      setCategories(categoryRes.data);
      setTags(tagRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot load data');
    } finally {
      setLoading(false);
    }
  };

  // Load once when the page opens
  useEffect(() => {
    loadData();
  }, []);

  // Add a category, or rename it if we are editing
  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      if (editId) {
        await api.put(`/categories/${editId}`, { name });
      } else {
        await api.post('/categories', { name, type });
      }
      setName('');
      setEditId(null);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot save category');
    }
  };

  const handleTagSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      if (editTagId) {
        await api.put(`/tags/${editTagId}`, { name: tagName });
      } else {
        await api.post('/tags', { name: tagName });
      }
      setTagName('');
      setEditTagId(null);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot save tag');
    }
  };

  // url is for example /categories/123 or /tags/123
  const handleDelete = async (url) => {
    try {
      setError('');
      await api.delete(url);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot delete');
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      {error && <p className="error">{error}</p>}

      <div className="card">
        <h2>Categories</h2>
        <form onSubmit={handleCategorySubmit}>
          <input
            placeholder="Category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <select value={type} onChange={(e) => setType(e.target.value)} disabled={editId !== null}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <button type="submit">{editId ? 'Save' : 'Add'}</button>
        </form>
        <ul>
          {categories.map((category) => (
            <li key={category._id}>
              {category.name} ({category.type})
              <button
                onClick={() => {
                  setEditId(category._id);
                  setName(category.name);
                  setType(category.type);
                }}
              >
                Edit
              </button>
              <button onClick={() => handleDelete(`/categories/${category._id}`)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2>Tags</h2>
        <form onSubmit={handleTagSubmit}>
          <input
            placeholder="Tag name"
            value={tagName}
            onChange={(e) => setTagName(e.target.value)}
            required
          />
          <button type="submit">{editTagId ? 'Save' : 'Add'}</button>
        </form>
        <ul>
          {tags.map((tag) => (
            <li key={tag._id}>
              {tag.name}
              <button
                onClick={() => {
                  setEditTagId(tag._id);
                  setTagName(tag.name);
                }}
              >
                Edit
              </button>
              <button onClick={() => handleDelete(`/tags/${tag._id}`)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}