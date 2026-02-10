import { useState } from 'react';
import '../styles/Ejercicio5.css';

function Ejercicio5() {
  const [isLogueado, setIsLogueado] = useState(false);
  const [mostrarDetalles, setMostrarDetalles] = useState(false);
  const [edad, setEdad] = useState('');
  const [filtro, setFiltro] = useState('todos'); // 'todos', 'disponibles', 'ocupados'

  const usuarios = [
    { id: 1, nombre: 'Ana García', rol: 'admin', activo: true },
    { id: 2, nombre: 'Carlos López', rol: 'usuario', activo: false },
    { id: 3, nombre: 'María Pérez', rol: 'admin', activo: true },
    { id: 4, nombre: 'Juan Martínez', rol: 'usuario', activo: true },
    { id: 5, nombre: 'Laura Sánchez', rol: 'usuario', activo: false },
  ];

  // Renderizado condicional 1: Login/Logout
  const handleLogin = () => {
    setIsLogueado(!isLogueado);
  };

  // Renderizado condicional 2: Filtrado de lista
  const usuariosFiltrados = usuarios.filter(usuario => {
    if (filtro === 'disponibles') return usuario.activo;
    if (filtro === 'ocupados') return !usuario.activo;
    return true;
  });

  // Renderizado condicional 3: Verificación de edad
  const edadNum = parseInt(edad);
  let mensajeEdad = '';
  let categoriaEdad = '';
  
  if (edad && !isNaN(edadNum)) {
    if (edadNum < 18) {
      mensajeEdad = 'Eres menor de edad';
      categoriaEdad = 'menor';
    } else if (edadNum >= 18 && edadNum < 65) {
      mensajeEdad = 'Eres adulto';
      categoriaEdad = 'adulto';
    } else {
      mensajeEdad = 'Eres adulto mayor';
      categoriaEdad = 'mayor';
    }
  }

  return (
    <div className="ejercicio5">
      <img src="/webp/logo.webp" alt="Logo" className="logo" />
      
      <h1>Ejercicio 5: Renderizado Condicional</h1>

      {/* Sección 1: Login Condicional con operador ternario */}
      <section className="seccion-login">
        <h2>1. Login/Logout</h2>
        <button onClick={handleLogin} className="btn-login">
          {isLogueado ? 'Cerrar Sesión' : 'Iniciar Sesión'}
        </button>
        
        {/* Renderizado condicional con operador ternario */}
        {isLogueado ? (
          <div className="usuario-info">
            <h3>Bienvenido, Usuario</h3>
            <p>✅ Sesión activa</p>
            <p>Tienes acceso completo al sistema</p>
          </div>
        ) : (
          <div className="usuario-info">
            <p>❌ No has iniciado sesión</p>
            <p>Por favor, inicia sesión para continuar</p>
          </div>
        )}
      </section>

      {/* Sección 2: Mostrar/Ocultar con operador && */}
      <section className="seccion-detalles">
        <h2>2. Mostrar/Ocultar Detalles</h2>
        <button 
          onClick={() => setMostrarDetalles(!mostrarDetalles)}
          className="btn-toggle"
        >
          {mostrarDetalles ? 'Ocultar Detalles' : 'Mostrar Detalles'}
        </button>
        
        {/* Renderizado condicional con operador && */}
        {mostrarDetalles && (
          <div className="detalles-info">
            <h3>Información Detallada</h3>
            <ul>
              <li>📍 Ubicación: Vigo, Galicia</li>
              <li>📞 Teléfono: 986 123 456</li>
              <li>📧 Email: info@ejemplo.com</li>
              <li>🕐 Horario: Lunes a Viernes, 9:00 - 18:00</li>
            </ul>
          </div>
        )}
        
        {/* Otro ejemplo de && operator */}
        {!mostrarDetalles && (
          <p className="mensaje-info">
            Haz clic en el botón para ver más información
          </p>
        )}
      </section>

      {/* Sección 3: Verificación de edad con if-else */}
      <section className="seccion-edad">
        <h2>3. Verificador de Edad</h2>
        <div className="input-group">
          <label htmlFor="edad">Ingresa tu edad:</label>
          <input
            type="number"
            id="edad"
            value={edad}
            onChange={(e) => setEdad(e.target.value)}
            placeholder="Ej: 25"
            min="0"
            max="120"
          />
        </div>
        
        {/* Renderizado condicional basado en múltiples condiciones */}
        {mensajeEdad && (
          <div className={`mensaje-edad ${categoriaEdad}`}>
            <p>{mensajeEdad}</p>
            {categoriaEdad === 'menor' && (
              <p>⚠️ Necesitas permiso parental</p>
            )}
            {categoriaEdad === 'adulto' && (
              <p>✅ Tienes acceso completo</p>
            )}
            {categoriaEdad === 'mayor' && (
              <p>🎉 Tienes descuento especial del 20%</p>
            )}
          </div>
        )}
      </section>

      {/* Sección 4: Lista filtrada */}
      <section className="seccion-usuarios">
        <h2>4. Lista de Usuarios (Filtrado)</h2>
        <div className="filtros">
          <button 
            onClick={() => setFiltro('todos')}
            className={filtro === 'todos' ? 'activo' : ''}
          >
            Todos ({usuarios.length})
          </button>
          <button 
            onClick={() => setFiltro('disponibles')}
            className={filtro === 'disponibles' ? 'activo' : ''}
          >
            Disponibles ({usuarios.filter(u => u.activo).length})
          </button>
          <button 
            onClick={() => setFiltro('ocupados')}
            className={filtro === 'ocupados' ? 'activo' : ''}
          >
            Ocupados ({usuarios.filter(u => !u.activo).length})
          </button>
        </div>

        {/* Renderizado condicional: mensaje si no hay usuarios */}
        {usuariosFiltrados.length === 0 ? (
          <p className="sin-resultados">No hay usuarios para mostrar</p>
        ) : (
          <ul className="lista-usuarios">
            {usuariosFiltrados.map(usuario => (
              <li key={usuario.id} className={usuario.activo ? 'activo' : 'inactivo'}>
                <span className="nombre">{usuario.nombre}</span>
                <span className="rol">{usuario.rol}</span>
                <span className="estado">
                  {usuario.activo ? '🟢 Disponible' : '🔴 Ocupado'}
                </span>
                {/* Renderizado condicional inline */}
                {usuario.rol === 'admin' && (
                  <span className="badge">👑 Admin</span>
                )}
              </li>
            ))}
          </ul>
        )}

        {/* Solo se muestra si hay usuarios y está logueado */}
        {usuariosFiltrados.length > 0 && isLogueado && (
          <p className="mensaje-extra">
            ✨ Como usuario logueado, puedes ver todos los detalles
          </p>
        )}
      </section>
    </div>
  );
}

export default Ejercicio5;
