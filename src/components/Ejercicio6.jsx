import { useState, useEffect, memo } from 'react';
import '../styles/Ejercicio6.css';

/* 
  EJERCICIO 6: Optimización con React.memo y corrección de errores en useEffect
  
  ERRORES A IDENTIFICAR Y CORREGIR:
  1. useEffect sin dependencias causando re-renders infinitos
  2. useEffect sin cleanup de intervalos
  3. Componente hijo que se re-renderiza innecesariamente (falta React.memo)
  4. useEffect con dependencias incorrectas
*/

// ⚠️ ERROR 1: Este componente se re-renderiza aunque sus props no cambien
// SOLUCIÓN: Envolver con React.memo
function TarjetaProducto({ producto }) {
  console.log(`🔄 Renderizando TarjetaProducto: ${producto.nombre}`);
  
  return (
    <div className="tarjeta-producto">
      <h3>{producto.nombre}</h3>
      <p className="precio">€{producto.precio}</p>
      <p className="stock">Stock: {producto.stock}</p>
    </div>
  );
}

// ✅ VERSIÓN OPTIMIZADA con memo (descomenta para usar la versión correcta)
// const TarjetaProducto = memo(({ producto }) => {
//   console.log(`🔄 Renderizando TarjetaProducto: ${producto.nombre}`);
  
//   return (
//     <div className="tarjeta-producto">
//       <h3>{producto.nombre}</h3>
//       <p className="precio">€{producto.precio}</p>
//       <p className="stock">Stock: {producto.stock}</p>
//     </div>
//   );
// });

// Componente con múltiples errores de useEffect
function Ejercicio6() {
  const [contador, setContador] = useState(0);
  const [mensajes, setMensajes] = useState([]);
  const [tiempo, setTiempo] = useState(0);
  const [datos, setDatos] = useState(null);
  const [busqueda, setBusqueda] = useState('');

  // Productos de ejemplo
  const productos = [
    { id: 1, nombre: 'Laptop', precio: 899, stock: 5 },
    { id: 2, nombre: 'Mouse', precio: 25, stock: 15 },
    { id: 3, nombre: 'Teclado', precio: 75, stock: 8 },
  ];

  // ⚠️ ERROR 2: useEffect sin array de dependencias causa re-renders infinitos
  // Cada vez que se actualiza el estado, se vuelve a ejecutar, causando otro update
  // PROBLEMA: setMensajes causa re-render → useEffect se ejecuta → setMensajes causa re-render...
  useEffect(() => {
    console.log('⚠️ Este useEffect se ejecuta en cada render!');
    setMensajes(prev => [...prev, `Render número ${Date.now()}`]);
  }); // ⚠️ FALTA el array de dependencias []

  // ✅ SOLUCIÓN: Agregar array de dependencias vacío
  // useEffect(() => {
  //   console.log('✅ Este useEffect se ejecuta solo una vez');
  //   setMensajes(['Componente montado correctamente']);
  // }, []); // ✅ Con [] solo se ejecuta al montar


  // ⚠️ ERROR 3: useEffect con setInterval sin cleanup
  // El intervalo continúa ejecutándose incluso después de desmontar el componente
  useEffect(() => {
    console.log('⏰ Iniciando intervalo que NO se limpiará...');
    const intervalo = setInterval(() => {
      setTiempo(prev => prev + 1);
      console.log('⏰ Tick del intervalo sin cleanup');
    }, 1000);
    
    // ⚠️ FALTA el return para limpiar el intervalo
  }, []);

  // ✅ SOLUCIÓN: Agregar función de cleanup
  // useEffect(() => {
  //   console.log('✅ Iniciando intervalo con cleanup');
  //   const intervalo = setInterval(() => {
  //     setTiempo(prev => prev + 1);
  //   }, 1000);
  //   
  //   return () => {
  //     console.log('✅ Limpiando intervalo');
  //     clearInterval(intervalo);
  //   };
  // }, []);


  // ⚠️ ERROR 4: useEffect con dependencias incorrectas
  // Busca datos cada vez que cambia 'busqueda', pero no debería si está vacío
  useEffect(() => {
    console.log('🔍 Buscando datos para:', busqueda);
    
    // Simulación de fetch
    const fetchDatos = async () => {
      const resultado = await new Promise(resolve => {
        setTimeout(() => {
          resolve({ query: busqueda, resultados: Math.floor(Math.random() * 100) });
        }, 500);
      });
      setDatos(resultado);
    };

    fetchDatos(); // ⚠️ Se ejecuta incluso si busqueda está vacío
  }, [busqueda]); // ⚠️ Falta validación

  // ✅ SOLUCIÓN: Agregar validación antes de hacer la búsqueda
  // useEffect(() => {
  //   if (busqueda.trim() === '') {
  //     setDatos(null);
  //     return;
  //   }
  //   
  //   console.log('✅ Buscando datos para:', busqueda);
  //   const fetchDatos = async () => {
  //     const resultado = await new Promise(resolve => {
  //       setTimeout(() => {
  //         resolve({ query: busqueda, resultados: Math.floor(Math.random() * 100) });
  //       }, 500);
  //     });
  //     setDatos(resultado);
  //   };
  //   
  //   fetchDatos();
  // }, [busqueda]);


  // ⚠️ ERROR 5: useEffect que depende de una función que cambia en cada render
  const procesarDatos = () => {
    console.log('📊 Procesando datos...');
    return contador * 2;
  };

  useEffect(() => {
    const resultado = procesarDatos();
    console.log('⚠️ Resultado procesado:', resultado);
  }, [procesarDatos]); // ⚠️ procesarDatos es una nueva función en cada render

  // ✅ SOLUCIÓN: Usar useCallback o mover la función dentro del useEffect
  // const procesarDatos = useCallback(() => {
  //   console.log('✅ Procesando datos...');
  //   return contador * 2;
  // }, [contador]);
  //
  // useEffect(() => {
  //   const resultado = procesarDatos();
  //   console.log('✅ Resultado procesado:', resultado);
  // }, [procesarDatos]);


  return (
    <div className="ejercicio6">
      <img src="/webp/logo.webp" alt="Logo" className="logo" />
      
      <h1>Ejercicio 6: Optimización y Errores en useEffect</h1>
      
      <div className="advertencia">
        <h2>⚠️ Este componente tiene errores intencionales</h2>
        <p>Abre la consola del navegador para ver los problemas:</p>
        <ul>
          <li>✅ useEffect sin array de dependencias (re-renders infinitos)</li>
          <li>✅ useEffect sin cleanup de intervalos</li>
          <li>✅ Componente sin React.memo (re-renders innecesarios)</li>
          <li>✅ useEffect con dependencias incorrectas</li>
        </ul>
        <p className="nota">
          💡 Las soluciones están comentadas en el código. Descomenta las versiones correctas.
        </p>
      </div>

      {/* Sección 1: Contador */}
      <section className="seccion">
        <h2>Contador</h2>
        <p className="numero-grande">{contador}</p>
        <button onClick={() => setContador(prev => prev + 1)} className="btn-primary">
          Incrementar
        </button>
        <p className="info">
          ⚠️ Al incrementar, las TarjetaProducto se re-renderizan aunque no cambien
        </p>
      </section>

      {/* Sección 2: Temporizador */}
      <section className="seccion">
        <h2>Temporizador (con error de cleanup)</h2>
        <p className="numero-grande">{tiempo}s</p>
        <p className="info">
          ⚠️ El intervalo no se limpia al desmontar (memory leak)
        </p>
      </section>

      {/* Sección 3: Búsqueda */}
      <section className="seccion">
        <h2>Búsqueda de Datos</h2>
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Escribe algo para buscar..."
          className="input-busqueda"
        />
        {datos && (
          <div className="resultados">
            <p>Búsqueda: "{datos.query}"</p>
            <p>Resultados encontrados: {datos.resultados}</p>
          </div>
        )}
        <p className="info">
          ⚠️ Busca incluso cuando el input está vacío
        </p>
      </section>

      {/* Sección 4: Productos (problema de re-renders) */}
      <section className="seccion">
        <h2>Lista de Productos</h2>
        <p className="info">
          ⚠️ Cada vez que cambias el contador, TODOS los productos se re-renderizan
        </p>
        <div className="grid-productos">
          {productos.map(producto => (
            <TarjetaProducto key={producto.id} producto={producto} />
          ))}
        </div>
      </section>

      {/* Sección 5: Mensajes de render */}
      <section className="seccion peligro">
        <h2>⚠️ Mensajes de Render (RE-RENDERS INFINITOS)</h2>
        <p className="info">
          Este componente está en un bucle infinito de re-renders!
        </p>
        <p>Total de renders: {mensajes.length}</p>
        <div className="scroll-mensajes">
          {mensajes.slice(-10).map((msg, idx) => (
            <p key={idx}>{msg}</p>
          ))}
        </div>
      </section>

      {/* Guía de soluciones */}
      <section className="seccion solucion">
        <h2>📝 Guía de Soluciones</h2>
        <div className="lista-soluciones">
          <div className="solucion-item">
            <h3>1. Re-renders infinitos</h3>
            <p>Agregar array de dependencias vacío <code>[]</code> al useEffect</p>
          </div>
          <div className="solucion-item">
            <h3>2. Cleanup de intervalos</h3>
            <p>Retornar una función que haga <code>clearInterval(intervalo)</code></p>
          </div>
          <div className="solucion-item">
            <h3>3. Optimización con memo</h3>
            <p>Envolver TarjetaProducto con <code>React.memo()</code></p>
          </div>
          <div className="solucion-item">
            <h3>4. Validación de dependencias</h3>
            <p>Verificar que busqueda no esté vacío antes de hacer fetch</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Ejercicio6;
