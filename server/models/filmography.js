const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Filmography = sequelize.define('filmography', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    movieId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'movies',
            key: 'id',
        },
        field: 'movie_id'
    },
    personId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'people',
            key: 'id',
        },
        field: 'person_id'
    },
    filmographyTypeId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'filmography_types',
            key: 'id',
        },
        field: 'filmography_type_id'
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
    tableName: 'filmographies',
    underscored: true,
});

module.exports = Filmography;
