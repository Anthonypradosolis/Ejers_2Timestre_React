import { useState, useEffect } from 'react';
import '../styles/Ejercicio1.css';

function Ejercicio1(){
    // Ejer 1
    const [tareasCompletadas, setTareasCompletadas] = useState({
        hacerColada: false,
        cuidarHermana:false,
        pasearPerro:false,
    })

    // Ejer 5
    const [ejecutando, setEjecutando] = useState(false);
    const [tema, setTema] = useState(()=>{
        return localStorage.getItem('theme') || 'claro';
    });
    // Ejer 5
    useEffect(()=>{
        if(tema === "dark"){
            document.documentElement.setAttribute("theme","dark");
        } else{
            document.documentElement.removeAttribute("theme");
        }
    }, [tema]);
    // Ejer 5
    const cambiarTema =() =>{
        const nuevoTema = tema === 'claro' ? 'dark' : 'claro';
        setTema(nuevoTema);
        localStorage.setItem('theme',nuevoTema);
    }

  // Funciones de tareas asíncronas
  const hacerColada = () => {
    return new Promise((resolve) => {
      console.log('Iniciando tarea: Hacer la colada');
      setTimeout(() => {
        resolve('Tarea finalizada: Hacer la colada');
      }, 3000);
    });
  };

  const cuidarHermana = () => {
    return new Promise((resolve) => {
      console.log('Iniciando tarea: Cuidar hermana');
      setTimeout(() => {
        resolve('Tarea finalizada: Cuidar hermana');
      }, 3000);
    });
  };

  const pasearPerro = () => {
    return new Promise((resolve) => {
      console.log('Iniciando tarea: Pasear perro');
      setTimeout(() => {
        resolve('Tarea finalizada: Pasear perro');
      }, 3000);
    });
  };
  // Ejer 1
  const ejecutarTareas = async ()=> {
    if(ejecutando) return
    setEjecutando(true);

    setTareasCompletadas({
        hacerColada: false,
        cuidarHermana:false,
        pasearPerro:false,
    });
    try {
        const hacer = await hacerColada();
        console.log('✓', hacer);
      setTareasCompletadas(prev => ({ ...prev, hacerColada: true }));

        const cuidar = await cuidarHermana();
        console.log('✓', cuidar);
        setTareasCompletadas(prev => ({...prev, cuidarHermana:true }))

        const pasear = await pasearPerro();
        console.log('✓', pasear);
        setTareasCompletadas(prev =>({...prev, pasearPerro: true}))

        console.log("Todas las tareas completadas");

        setTimeout(()=>{
            setTareasCompletadas({
                hacerColada:false,
                cuidarHermana:false,
                pasearPerro: false,
            });
            setEjecutando(false);
        },7000)
    } catch (error) {
        console.log('error',error);
        setEjecutando(false);
    }
  }




  return (
 <div className="ejercicio1">
      <img src="/webp/logo.webp" alt="Logo" className="logo" />

      <h2>Ejercicio 1 - Tareas de Sinchan</h2>

      <div className="tareas-container">
        <div className="hacer-colada">
          <img
        // tenemos que añadir el clasName para cambiar el atributo
            className={tareasCompletadas.hacerColada ? 'color' : 'blanco-negro'}
            src="/webp/hacer-colada.webp"
            alt="Hacer la colada"
          />
        </div>

        <div className="cuidar-hermana">
          <img
            className={tareasCompletadas.cuidarHermana ? 'color': 'blanco-negro'}
            src="/webp/cuidar-hermana.webp"
            alt="Cuidar hermana"
          />
        </div>

        <div className="pasear-perro">
          <img
            className={tareasCompletadas.pasearPerro ? 'color': 'blanco-negro'}
            src="/webp/pasear-perro.webp"
            alt="Pasear perro"
          />
        </div>
      </div>

      <div className="botones-container">
        {/* Botón para ejecutar las tareas */}
        <button 
          className="boton-tareas" 
          // onClick ejecuta la función que hace las 3 tareas secuencialmente
          onClick={ejecutarTareas}
          // disabled desactiva el botón mientras se están ejecutando las tareas
          disabled={ejecutando}
        >
          {/* Operador ternario: si está ejecutando muestra un mensaje, si no muestra el texto del botón */}
          {ejecutando ? 'Haciendo tareas...' : '¡Hacer tareas!'}
        </button>
        
        {/* Botón para cambiar entre tema claro y oscuro */}
        <button className="boton-tema" onClick={cambiarTema}>
          {/* Cambia el texto del botón según el tema actual */}
          {tema === 'dark' ? 'Cambiar Tema Claro' : 'Cambiar Tema Oscuro'}
        </button>
      </div>
    </div>
  );
}

export default Ejercicio1;