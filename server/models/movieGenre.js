const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MovieGenre = sequelize.define('MovieGenre', {
    movieId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'Movies',
            key: 'id',
        },
    },
    genreId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'Genres',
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
}, {
    primaryKey: ['movieId', 'genreId'], tableName: 'movie_genres'
});

module.exports = MovieGenre;
