import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="card">
      <h2>404 - Page not found</h2>
      <button onClick={() => navigate(-1)}>Go back</button>
    </div>
  );
}