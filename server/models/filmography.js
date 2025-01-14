const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Filmography = sequelize.define('Filmography', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    movieId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'Movies',
            key: 'id',
        },
    },
    personId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'People',
            key: 'id',
        },
    },
    filmographyTypeId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'FilmographyTypes',
            key: 'id',
        },
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
}, {tableName: 'filmographies'});

module.exports = Filmography;
