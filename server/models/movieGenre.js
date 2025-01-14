const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MovieGenre = sequelize.define('movieGenre', {
    movieId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'movies',
            key: 'id',
        },
        field: 'movie_id'
    },
    genreId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'genres',
            key: 'id',
        },
        field: 'genre_id'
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
    primaryKey: ['movie_id', 'genre_id'],
    tableName: 'movie_genres',
    underscored: true,
});

module.exports = MovieGenre;
