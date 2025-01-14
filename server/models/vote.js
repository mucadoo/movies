const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Vote = sequelize.define('vote', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    email: {
        type: DataTypes.STRING,
        field: 'email'
    },
    grade: {
        type: DataTypes.INTEGER,
        field: 'grade'
    },
    movieId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'movies',
            key: 'id',
        },
        field: 'movie_id'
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
    tableName: 'votes',
    underscored: true,
});

module.exports = Vote;
