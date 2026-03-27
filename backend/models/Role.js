const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); 

const Role = sequelize.define('Role', {
    
    descripcion: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'roles', // tabla en sql
    timestamps: false 
});

module.exports = Role;