const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const FilmographyType = sequelize.define('filmographyType', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        field: 'name'
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'updated_at'
    },
}, {
    tableName: 'filmography_types',
    underscored: true,
});

module.exports = FilmographyType;
