import { useState } from 'react';
import '../styles/Ejercicio4.css';

function Ejercicio4() {
  const [formData, setFormData] = useState({
    nombre: '',
    edad: '',
    direccion: '',
    telefono: '',
    clase: '',
    alergenos: []
  });

  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  // Manejar cambios en inputs de texto
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Limpiar error del campo al escribir
    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Manejar checkboxes de alérgenos
  const handleCheckbox = (e) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      alergenos: checked
        ? [...prev.alergenos, value]
        : prev.alergenos.filter(a => a !== value)
    }));
  };

  // Validación del formulario
  const validarFormulario = () => {
    const nuevosErrores = {};

    // Validar nombre (5-50 caracteres)
    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es requerido';
    } else if (formData.nombre.length < 5) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 5 caracteres';
    } else if (formData.nombre.length > 50) {
      nuevosErrores.nombre = 'El nombre no puede superar 50 caracteres';
    }

    // Validar edad (3-5 años)
    const edad = parseInt(formData.edad);
    if (!formData.edad) {
      nuevosErrores.edad = 'La edad es requerida';
    } else if (isNaN(edad) || edad < 3 || edad > 5) {
      nuevosErrores.edad = 'La edad debe estar entre 3 y 5 años';
    }

    // Validar dirección (máximo 50 caracteres)
    if (!formData.direccion.trim()) {
      nuevosErrores.direccion = 'La dirección es requerida';
    } else if (formData.direccion.length > 50) {
      nuevosErrores.direccion = 'La dirección no puede superar 50 caracteres';
    }

    // Validar teléfono (9 dígitos)
    const regexTelefono = /^[0-9]{9}$/;
    if (!formData.telefono) {
      nuevosErrores.telefono = 'El teléfono es requerido';
    } else if (!regexTelefono.test(formData.telefono)) {
      nuevosErrores.telefono = 'El teléfono debe tener exactamente 9 dígitos';
    }

    // Validar clase
    if (!formData.clase) {
      nuevosErrores.clase = 'Debe seleccionar una clase';
    }

    return nuevosErrores;
  };

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevosErrores = validarFormulario();

    // Que hace el Obkect.key: Verifica si el objeto de errores tiene alguna propiedad. Si tiene al menos una, significa que hay errores de validación y se actualiza el estado de errores. Si no tiene ninguna propiedad, se procede a enviar el formulario al backend.
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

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
    setErrores({});
    setEnviado(false);
  };

  return (
    <div className="ejercicio4">
      <header>
        <nav>
          <a>Formulario Guardería</a>
        </nav>
      </header>

      <main>
        {enviado && (
          <div className="mensaje-exito">
            ¡Registro guardado correctamente!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre:</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              placeholder="Ingresa su nombre"
              value={formData.nombre}
              onChange={handleChange}
            />
            {errores.nombre && <span className="error">{errores.nombre}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="edad">Edad:</label>
            <input
              type="number"
              id="edad"
              name="edad"
              placeholder="Edad"
              value={formData.edad}
              onChange={handleChange}
            />
            {errores.edad && <span className="error">{errores.edad}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="direccion">Dirección:</label>
            <input
              type="text"
              id="direccion"
              name="direccion"
              placeholder="Introduzca su dirección"
              value={formData.direccion}
              onChange={handleChange}
            />
            {errores.direccion && <span className="error">{errores.direccion}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="telefono">Teléfono:</label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              placeholder="Ingrese su teléfono"
              value={formData.telefono}
              onChange={handleChange}
            />
            {errores.telefono && <span className="error">{errores.telefono}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="clase">Preferencia de Clase:</label>
            <select
              id="clase"
              name="clase"
              value={formData.clase}
              onChange={handleChange}
            >
              <option value="">-- Selecciona una clase --</option>
              <option value="Rosas">Rosas (prof. Ume Matsuzaka)</option>
              <option value="Girasoles">Girasoles (prof. Midori Yoshinaga)</option>
              <option value="Cerezos">Cerezos (prof. Masumi Ageo)</option>
            </select>
            {errores.clase && <span className="error">{errores.clase}</span>}
          </div>

          <fieldset>
            <legend>Alérgenos:</legend>
            <div className="checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="alergenos"
                  value="Leche"
                  checked={formData.alergenos.includes('Leche')}
                  onChange={handleCheckbox}
                />
                Leche
              </label>

              <label>
                <input
                  type="checkbox"
                  name="alergenos"
                  value="Huevos"
                  checked={formData.alergenos.includes('Huevos')}
                  onChange={handleCheckbox}
                />
                Huevos
              </label>

              <label>
                <input
                  type="checkbox"
                  name="alergenos"
                  value="Frutos Secos"
                  checked={formData.alergenos.includes('Frutos Secos')}
                  onChange={handleCheckbox}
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

export default Ejercicio4;
