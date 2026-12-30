import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import TransactionForm from './pages/TransactionForm';
import Categories from './pages/Categories';
import Budgets from './pages/Budgets';
import Reports from './pages/Reports';
import UserList from './pages/UserList';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        {/* Public pages */}
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* Logged-in users */}
        <Route index element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
        <Route path="transactions/new" element={<ProtectedRoute><TransactionForm /></ProtectedRoute>} />
        <Route path="transactions/:id/edit" element={<ProtectedRoute><TransactionForm /></ProtectedRoute>} />
        <Route path="categories" element={<ProtectedRoute><Categories /></ProtectedRoute>} />
        <Route path="budgets" element={<ProtectedRoute><Budgets /></ProtectedRoute>} />
        <Route path="reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />

        {/* Admin only */}
        <Route path="users" element={<ProtectedRoute adminOnly><UserList /></ProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}