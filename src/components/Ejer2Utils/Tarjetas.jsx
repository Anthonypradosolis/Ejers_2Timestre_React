import Tarjeta from "./Tarjeta";
import '../../styles/Ejercicio2.css';
function Tarjetas({nenos, funcion}){
    return(
        <div className='tarjetas-container'> 
            {nenos.map(n =>(
                <Tarjeta 
                    key={n.nombre}
                    neno={n}
                    funcion={()=>funcion(n)}
                ></Tarjeta>
            ))}
        </div>
    )
}

export default Tarjetas;