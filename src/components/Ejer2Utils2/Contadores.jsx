import '../../styles/Ejercicio2.css';
function Contadores({nenoCasa, nenoParque}){
    return(
        <div className="contadores-container">
            <span>Contadores nº niños casa</span>
            <span className="contador-casa">{nenoCasa}</span>
            <span>Contadores nº niños parque</span>
            <span className="contador-parque">{nenoParque}</span>
        </div>
    )
}
export default Contadores;