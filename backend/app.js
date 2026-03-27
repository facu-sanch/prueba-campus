const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const Role = require('./models/Role');
require('dotenv').config();

const app = express();

// 1. MIDDLEWARES
app.use(cors());
app.use(express.json()); 

// 2. RUTAS (CRUD)
// Listar roles
app.get('/roles', async (req, res) => {
    try {
        const roles = await Role.findAll();
        res.json(roles);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Crear un rol
app.post('/roles', async (req, res) => {
    try {
        const nuevoRol = await Role.create(req.body);
        res.status(201).json(nuevoRol);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Eliminar un rol (DELETE)
app.delete('/roles/:id', async (req, res) => {
    try {
        const { id } = req.params;
        console.log(`Intentando borrar el rol con ID: ${id}`); // Esto aparecerá en tu terminal

        // busco rol
        const rol = await Role.findByPk(id);
        
        if (!rol) {
            console.log("Rol no encontrado en la base de datos");
            return res.status(404).json({ error: 'Rol no encontrado' });
        }

        await rol.destroy();
        console.log("Rol borrado con éxito");
        res.json({ mensaje: 'Rol eliminado correctamente' });
        
    } catch (error) {
        console.error("Error al borrar:", error);
        res.status(500).json({ error: error.message });
    }
});

// 3. ARRANCAR EL SERVIDOR
const PORT = 3000;

sequelize.authenticate()
    .then(() => {
        console.log('--- PASO 1: Conectado a MySQL en Docker ---');
        
        
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`--- PASO 2: SERVIDOR CORRIENDO EN PUERTO ${PORT} ---`);
            console.log(`--- PASO 3: Probá entrar a http://127.0.0.1:${PORT}/roles ---`);
        });
    })
    .catch(err => {
        console.error('ERROR CRÍTICO DE CONEXIÓN:', err);
    });