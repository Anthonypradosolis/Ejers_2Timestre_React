import { useState } from 'react';
import '../styles/Ejercicio4.css';

function Ejercicio4p() {
  // Estado del formulario con validación HTML5 nativa
  const [formData, setFormData] = useState({
    nombre: '',
    edad: '',
    direccion: '',
    telefono: '',
    clase: '',
    alergenos: []
  });

  const [enviado, setEnviado] = useState(false);

  // Manejar cambios en inputs de texto, número y select
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Manejar checkboxes de alérgenos
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    
    if (checked) {
      // Añadir al array
      setFormData(prev => ({
        ...prev,
        alergenos: [...prev.alergenos, value]
      }));
    } else {
      // Quitar del array
      setFormData(prev => ({
        ...prev,
        alergenos: prev.alergenos.filter(a => a !== value)
      }));
    }
  };

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // HTML5 ya validó todos los campos, proceder a enviar
    console.log('Formulario válido:', formData);

    // Enviar al backend
    try {
      const response = await fetch('http://localhost:3000/api/registro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setEnviado(true);
        // Limpiar formulario después de 2 segundos
        setTimeout(() => {
          setFormData({
            nombre: '',
            edad: '',
            direccion: '',
            telefono: '',
            clase: '',
            alergenos: []
          });
          setEnviado(false);
        }, 2000);
      } else {
        alert('Error al enviar el formulario');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al conectar con el servidor');
    }
  };

  // Resetear formulario
  const handleReset = () => {
    setFormData({
      nombre: '',
      edad: '',
      direccion: '',
      telefono: '',
      clase: '',
      alergenos: []
    });
    setEnviado(false);
  };

  return (
    <div className="ejercicio4">
      <header>
        <nav>
          <a>Formulario Guardería - Validación HTML5</a>
        </nav>
      </header>

      <main>
        {enviado && (
          <div className="mensaje-exito">
            ¡Registro guardado correctamente!
          </div>
        )}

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

          {/* Edad: required + min + max */}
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
              placeholder="Edad (3-5 años)"
            />
          </div>

          {/* Dirección: required + maxLength */}
          <div className="form-group">
            <label htmlFor="direccion">Dirección:</label>
            <input
              type="text"
              id="direccion"
              name="direccion"
              value={formData.direccion}
              onChange={handleChange}
              required
              maxLength={50}
              placeholder="Introduzca su dirección (máx. 50 caracteres)"
            />
          </div>

          {/* Teléfono: required + pattern (9 dígitos) */}
          <div className="form-group">
            <label htmlFor="telefono">Teléfono de Contacto:</label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              required
              pattern="[0-9]{9}"
              placeholder="Teléfono (9 dígitos)"
              title="Debe contener exactamente 9 dígitos"
            />
          </div>

          {/* Clase: required */}
          <div className="form-group">
            <label htmlFor="clase">Preferencia de Clase:</label>
            <select
              id="clase"
              name="clase"
              value={formData.clase}
              onChange={handleChange}
              required
            >
              <option value="">-- Selecciona una clase --</option>
              <option value="Rosas">Rosas (prof. Ume Matsuzaka)</option>
              <option value="Girasoles">Girasoles (prof. Midori Yoshinaga)</option>
              <option value="Cerezos">Cerezos (prof. Masumi Ageo)</option>
            </select>
          </div>

          {/* Alérgenos: checkboxes múltiples (opcional, sin required) */}
          <fieldset>
            <legend>Alérgenos:</legend>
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

              <label>
                <input
                  type="checkbox"
                  name="alergenos"
                  value="Pescado"
                  checked={formData.alergenos.includes('Pescado')}
                  onChange={handleCheckboxChange}
                />
                Pescado
              </label>

              <label>
                <input
                  type="checkbox"
                  name="alergenos"
                  value="Gluten"
                  checked={formData.alergenos.includes('Gluten')}
                  onChange={handleCheckboxChange}
                />
                Gluten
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

export default Ejercicio4p;