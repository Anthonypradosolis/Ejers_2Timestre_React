import { useState, useEffect } from 'react';
import '../styles/Ejercicio3.css';

function Ejercicio3() {
  const [horas, setHoras] = useState('00');
  const [minutos, setMinutos] = useState('00');
  const [segundos, setSegundos] = useState('00');

  useEffect(() => {
    function horaMerienda() {
      const ahora = new Date();
      
      // Crear objeto Date para las 17:00 de hoy
      const merienda = new Date();
      merienda.setHours(20, 0, 0, 0);
      
      // Calcular la diferencia en milisegundos
      const diferenciaMilisegundos = merienda - ahora;
      
      // Si ya pasó la hora o es exactamente la hora
      if (diferenciaMilisegundos <= 0) {
        setHoras('00');
        setMinutos('00');
        setSegundos('00');
      } else {
        // Convertir milisegundos a horas, minutos y segundos
        const totalSegundos = Math.floor(diferenciaMilisegundos / 1000);
        const hrs = Math.floor(totalSegundos / 3600);
        const mins = Math.floor((totalSegundos % 3600) / 60);
        const segs = totalSegundos % 60;
        
           setHoras(String(hrs).padStart(2,'0'));
            setMinutos(String(mins).padStart(2,'0'));
            setSegundos(String(segs).padStart(2,'0'));
      }
    }

    // Ejecutar inmediatamente
    horaMerienda();

    // Actualizar cada segundo
    const intervalo = setInterval(horaMerienda, 1000);

    // Limpiar intervalo al desmontar
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="ejercicio3">
      <img src="/webp/logo.webp" alt="Logo" className="logo" />

      <div id="cuenta-atras">
        <h2>Tiempo hasta la Merena</h2>
        <div id="tiempo-restante">
          <span id="horas">{horas}</span>:
          <span id="minutos">{minutos}</span>:
          <span id="segundos">{segundos}</span>
        </div>
      </div>
    </div>
  );
}

export default Ejercicio3;
