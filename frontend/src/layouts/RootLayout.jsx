import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';

export default function RootLayout() {
  const { theme } = useTheme();

  return (
    <div className={`app-wrapper ${theme}`}>
      <Navbar />
      <main className="container">
        {/* The current page is shown here */}
        <Outlet />
      </main>
    </div>
  );
}