import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home">
      <img src="/webp/logo.webp" alt="Logo" className="logo-home" />
      <h1>Examen de JavaScript - React</h1>
      <p>Selecciona un ejercicio:</p>
      
      <div className="ejercicios-grid">
        <Link to="/ejercicio1" className="ejercicio-card">
          <h3>Ejercicio 1</h3>
          <p>Tareas Asíncronas de Sinchan</p>
        </Link>
        
        <Link to="/ejercicio2" className="ejercicio-card">
          <h3>Ejercicio 2</h3>
          <p>Pendiente...</p>
        </Link>
        
        <Link to="/ejercicio3" className="ejercicio-card">
          <h3>Ejercicio 3</h3>
          <p>Pendiente...</p>
        </Link>
        
        <Link to="/ejercicio4" className="ejercicio-card">
          <h3>Ejercicio 4</h3>
          <p>Pendiente...</p>
        </Link>
        
        <Link to="/ejercicio5" className="ejercicio-card">
          <h3>Ejercicio 5</h3>
          <p>Pendiente...</p>
        </Link>
      </div>
    </div>
  );
}

export default Home;
