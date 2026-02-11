import { useEffect, useState } from 'react';
import '../styles/Ejercicio2.css';
import Contadores from './Ejer2Utils/Contadores';
import Tarjetas from './Ejer2Utils/Tarjetas';

const url= "http://localhost:3000/api/girasoles";

function Ejercicio2(){
    const [nenosCasa, setNenosCasa] = useState([]);
    const [nenosParque, setNenosParque] = useState([]);

useEffect(()=>{
    fetch(url)
    .then(res =>res.json())
    .then(data=>setNenosCasa(data))
},[]);

const mandarAlParque = ()=>{
    if(nenosCasa.length===0) return;

    const randomIndex = Math.floor(Math.random() * nenosCasa.length);
    const nenoSeleccionado = nenosCasa[randomIndex];

    setNenosCasa(prev => prev.filter((_,index) => index !== randomIndex));
    setNenosParque(prev => [...prev,nenoSeleccionado]);

};

const devolverACasa = (neno) => {
    setNenosParque(prev => prev.filter(n => n.nombre !== neno.nombre));
    setNenosCasa(prev => [...prev, neno]);
};

return(
    <div className='ejercicio2'>
        <img src="/webp/logo.webp" alt="Logo" className='logo'/>
        <Contadores casa={nenosCasa.length} parque={nenosParque.length}></Contadores>
        <Tarjetas nenos={nenosParque} funcion={devolverACasa}></Tarjetas>
        <button className='boton-parque' onClick={mandarAlParque}>
            ¡Un niño llega al parque!
        </button>
    </div>
    )
}
export default Ejercicio2;