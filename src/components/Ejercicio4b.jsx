import { useState } from "react";
import '../styles/Ejercicio4.css';

function Ejercicio4b(){

    const [formData, setFormData] = useState({
    nombre: '',
    edad: '',
    direccion: '',
    telefono: '',
    clase:'',
    alergenos:[],
  });

  const [enviado, setEnviado] = useState(false);

  // Manejar cambios en inputs de texto, número y select
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value 
    });
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setFormData(prev=>({
        ...prev,
        alergenos: [...prev.alergenos,value]
      }));
    } else {
      setFormData(prev=>({
        ...prev,
        alergenos: prev.alergenos.filter(a => a !== value)
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Formulario valido:". formData);

    try {
        const response = await fetch('http://localhost:3000/api/registro',{
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        if(response.ok){
            setEnviado(true);
            setTimeout(()=>{
                setFormData({
                    nombre: '',
                    edad: '',
                    direccion: '',
                    telefono: '',
                    clase:'',
                    alergenos:[],
                });
                setEnviado(false);
            },2000);
        }else{
            alert('Error al enviar el formulario'); 
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al conectar con el servidor'); 
    }
 }
    const handleReset = (e) => {
        e.preventDefault();
        console.log(formData);
    // Resetear el formulario después del envío
        setFormData({
            nombre: '',
            edad: '',
            direccion: '',
            telefono: '',
            clase:'',
            alergenos:[],
        });
        setEnviado(false);
  };

  return(
    <div className="ejercicio4">
    <header>
        <nav>
            <a>Formulario Guarderia - Validacion HTML5</a></nav>    
    </header>
    <main>
        {/*Rederizado condicional redirige mensajes para verlos tanto bien como mal*/}
        {enviado && (<div className="mensaje-exito">
            ¡Registro guardado correctamente!
        </div>)}
        <form onSubmit={handleSubmit}>
        {/* Nombre: required + minLength + maxLength */}
        <div className="form-group">
            <label htmlFor="nombre">Nombre Completo:</label>
            <input 
            type="text" 
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            minLength={5}
            maxLength={50}
            placeholder="Ingresa su nombre (5-50 caracteres)"
            />
        </div>
        <div className="form-group">
            <label htmlFor="edad">Edad:</label>
            <input 
            type="number" 
            id="edad"
            name="edad"
            value={formData.edad}
            onChange={handleChange}
            required
            min={3}
            max={5}
            placeholder="Ingresa su edad (3-5 años)"
            />
        </div>     
        <div className="form-group">
            <label htmlFor="direccion">Direccion:</label>
            <input 
            type="text" 
            id="direccion"
            name="direccion"
            value={formData.direccion}
            onChange={handleChange}
            required
            rows={5}
            maxLength={50}
            placeholder="Introduzca su direccion (max 50 caracteres)"
            />
        </div>     
        <div className="form-group">
            <label htmlFor="telefono">Telefono:</label>
            <input 
            type="tel" 
            id="telefono"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            required
            pattern="[0-9]{9}"
            placeholder="Introduzca su numero "
            title="Debe contener 9 digitos"
            />
        </div>

        <div className="form-group">
            <label htmlFor="clase">Preferencia de Clase:</label>
            <select    
            name="clase" 
            id="clase"
            value={formData.clase}
            onChange={handleChange}
            required
            >
                <option value="">--Selecciona una clase--</option>
                <option value="Rosas">Rosas (prof. Ume Matsuzaka)</option>
                <option value="Girasoles">Girasoles (prof. Midori Yoshinaga)</option>
                <option value="Cerezos">Cerezos (prof. Masumi Ageo)</option>
            </select>
        </div>
        <fieldset>  
            <legend>Alergenos:</legend>
            <div className="checkbox-group">
                <label>
                    <input 
                    type="checkbox" 
                    name="alergenos"
                    value="Leche"
                    checked={formData.alergenos.includes('Leche')}
                    onChange={handleCheckboxChange}
                    />
                    Leche
                </label>
                <label>
                    <input 
                    type="checkbox" 
                    name="alergenos"
                    value="Huevos"
                    checked={formData.alergenos.includes('Huevos')}
                    onChange={handleCheckboxChange}
                    />
                    Huevos
                </label>
                <label>
                    <input 
                    type="checkbox" 
                    name="alergenos"
                    value="Frutos Secos"
                    checked={formData.alergenos.includes('Frutos Secos')}
                    onChange={handleCheckboxChange}
                    />
                    Frutos Secos
                </label>
            </div>
        </fieldset>
        
        <div className="botones-container">
            <button type="submit">Enviar Formulario</button>
            <button type="button" onClick={handleReset}>Limpiar formulario</button>
        </div>
</form>
</main>
</div>
  );
}
export default Ejercicio4b;