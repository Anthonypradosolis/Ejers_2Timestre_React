import '../../styles/Ejercicio2.css';
function Contadores({casa,parque}){
    return (
        <div className='contadores-container'>
            <span>Nº de niños en casa</span>
            <span className='contador-casa'>{casa}</span>
            <span>Nº de niños en parque</span>
            <span className='contador-parque'>{parque}</span>
        </div>
    )
}

export default Contadores;