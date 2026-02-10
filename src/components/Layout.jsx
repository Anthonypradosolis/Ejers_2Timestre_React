import { Link, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import '../styles/Layout.css';

function Layout() {
  const location = useLocation();

  // Cargar tema inicial desde localStorage
  useEffect(() => {
    const temaGuardado = localStorage.getItem('theme');
    if (temaGuardado === 'dark') {
      document.documentElement.setAttribute('theme', 'dark');
    }
  }, []);


  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-content">
          <Link to="/" className="nav-brand">
            🏠 Inicio
          </Link>
          
          <div className="nav-links">
            <Link to="/ejercicio1" className={location.pathname === '/ejercicio1' ? 'active' : ''}>
              Ejercicio 1
            </Link>
            <Link to="/ejercicio2" className={location.pathname === '/ejercicio2' ? 'active' : ''}>
              Ejercicio 2
            </Link>
            <Link to="/ejercicio3" className={location.pathname === '/ejercicio3' ? 'active' : ''}>
              Ejercicio 3
            </Link>
            <Link to="/ejercicio4" className={location.pathname === '/ejercicio4' ? 'active' : ''}>
              Ejercicio 4
            </Link>
            <Link to="/ejercicio5" className={location.pathname === '/ejercicio5' ? 'active' : ''}>
              Ejercicio 5
            </Link>
            <Link to="/ejercicio6" className={location.pathname === '/ejercicio6' ? 'active' : ''}>
              Ejercicio 6
            </Link>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
