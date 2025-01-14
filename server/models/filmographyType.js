const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const FilmographyType = sequelize.define('FilmographyType', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
}, {tableName: 'filmography_types'});

module.exports = FilmographyType;
