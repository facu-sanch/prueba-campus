import React, { useState, useEffect } from 'react';

function App() {
  const [roles, setRoles] = useState([]);
  const [nuevaDescripcion, setNuevaDescripcion] = useState("");

  // 1. FUNCIÓN PARA TRAER LOS ROLES (GET)
  const cargarRoles = async () => {
    try {
      const res = await fetch('http://127.0.0.1:3000/roles');
      if (!res.ok) throw new Error('Error en la respuesta del servidor');
      const data = await res.json();
      setRoles(data);
    } catch (error) {
      console.error("Error al cargar roles:", error);
    }
  };

  // Esto se ejecuta una sola vez cuando se abre la página
  useEffect(() => {
    cargarRoles();
  }, []);

  // 2. FUNCIÓN PARA CREAR UN NUEVO ROL (POST)
  const crearRol = async (e) => {
    e.preventDefault();
    if (!nuevaDescripcion.trim()) return; // No enviar si está vacío

    try {
      const res = await fetch('http://127.0.0.1:3000/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ descripcion: nuevaDescripcion.toUpperCase() })
      });

      if (res.ok) {
        setNuevaDescripcion(""); // Limpiamos el texto
        cargarRoles(); // Recargamos lista para ver nuevo rol
      }
    } catch (error) {
      console.error("Error al crear el rol:", error);
    }
  };
  const eliminarRol = async (id) => {
    if (window.confirm("¿Estás seguro de que querés eliminar este rol?")) {
      try {
        
        const res = await fetch(`http://127.0.0.1:3000/roles/${id}`, {
          method: 'DELETE',
        });

        if (res.ok) {
          cargarRoles(); 
        } else {
          alert("El servidor no pudo borrar el rol.");
        }
      } catch (error) {
        console.error("Error de red:", error);
      }
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ color: '#0056b3' }}>Gestión de Roles - Campus Córdoba</h1>
      
      <hr />
      
      <div style={{ backgroundColor: '#f4f4f4', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
        <h3>Crear nuevo rol</h3>
        <form onSubmit={crearRol}>
          <input 
            type="text" 
            placeholder="Ej: EDITOR, COORDINADOR" 
            value={nuevaDescripcion}
            onChange={(e) => setNuevaDescripcion(e.target.value)}
            style={{ padding: '10px', width: '70%', marginRight: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Guardar
          </button>
        </form>
      </div>

      <h3>Lista de Roles actuales:</h3>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {roles.length > 0 ? (
          roles.map(rol => (
            <li key={rol.id} style={{ padding: '10px', borderBottom: '1px solid #ddd', backgroundColor: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span><strong>ID {rol.id}:</strong> {rol.descripcion}</span>
              
              {/* BOTÓN DE ELIMINAR */}
              <button 
                onClick={() => eliminarRol(rol.id)} 
                style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', padding: '5px 10px' }}
              >
                Eliminar
              </button>
            </li>
          ))
        ) : (
          <p style={{ color: 'red' }}>No se encontraron roles o el backend está apagado.</p>
        )}
      </ul>
    </div>
  );
}

export default App;


