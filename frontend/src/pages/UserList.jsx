import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function UserList() {
  const currentUser = useSelector((state) => state.auth.user);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRole = async (id, role) => {
    try {
      setError('');
      await api.put(`/users/${id}/role`, { role });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot change role');
    }
  };

  const handleDelete = async (id) => {
    try {
      setError('');
      await api.delete(`/users/${id}`);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot delete');
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="card">
      <h2>Users</h2>
      {error && <p className="error">{error}</p>}
      <ul>
        {users.map((u) => (
          <li key={u._id}>
            {u.name} - {u.email}
            {/* An admin cannot change or delete their own account here */}
            {u._id !== currentUser.id && (
              <>
                <select value={u.role} onChange={(e) => handleRole(u._id, e.target.value)}>
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
                <button onClick={() => handleDelete(u._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}