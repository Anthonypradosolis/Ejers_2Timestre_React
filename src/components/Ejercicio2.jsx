import { useState, useEffect } from 'react';
import '../styles/Ejercicio2.css';

function Ejercicio2() {
  const [nenosCasa, setNenosCasa] = useState([]);
  const [nenosParque, setNenosParque] = useState([]);

  // Obtener los datos iniciales del servidor
  async function obtenerNenos() {
    try {
      const response = await fetch("http://localhost:3000/api/girasoles");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const datos = await response.json();
      setNenosCasa(datos);
      console.log("Girasoles obtenidos:", datos);
    } catch (error) {
      console.error("Error al obtener girasoles:", error);
    }
  }

  // Cargar datos al montar el componente
  useEffect(() => {
    obtenerNenos();
  }, []);

  // Función para enviar un niño aleatorio al parque
  const mandarAlParque = () => {
    if (nenosCasa.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * nenosCasa.length);
    const nenoSeleccionado = nenosCasa[randomIndex];
    
    // Remover de casa y agregar al parque
    setNenosCasa(prev => prev.filter((_, index) => index !== randomIndex));
    setNenosParque(prev => [...prev, nenoSeleccionado]);
  };

  // Función para devolver un niño a casa
  const devolverACasa = (neno) => {
    setNenosParque(prev => prev.filter(n => n.nombre !== neno.nombre));
    setNenosCasa(prev => [...prev, neno]);
  };

  return (
    <div className="ejercicio2">
      <img src="/webp/logo.webp" alt="Logo" className="logo" />
      
      <div className="contadores-container">
        <span>Nº de niñes en casa: </span>
        <span className="contador-casa">{nenosCasa.length}</span>
        <span>Nº de niñes en el parque: </span>
        <span className="contador-parque">{nenosParque.length}</span>
      </div>

      <div className="tarjetas-container">
        {nenosParque.map((neno, index) => (
          <div 
            key={`${neno.nombre}-${index}`} 
            className="tarjeta"
            onClick={() => devolverACasa(neno)}
          >
            <p>{neno.nombre}</p>
            <img src={neno.img} alt={neno.nombre} />
          </div>
        ))}
      </div>

      <button className="boton-parque" onClick={mandarAlParque}>
        ¡Un niñe llega al parque!
      </button>
    </div>
  );
}

export default Ejercicio2;
