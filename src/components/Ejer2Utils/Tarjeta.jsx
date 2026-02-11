import '../../styles/Ejercicio2.css';
function Tarjeta({neno, funcion}){
    return(
        <div className="tarjeta" onClick={funcion}>   
            <p>{neno.nombre}</p>
            <img src={neno.img} alt={neno.nombre}/>
        </div>
    )
}

export default Tarjeta;