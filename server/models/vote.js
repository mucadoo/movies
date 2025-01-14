const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Vote = sequelize.define('Vote', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    email: {
        type: DataTypes.STRING,
    },
    grade: {
        type: DataTypes.INTEGER,
    },
    movieId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'Movies', // references the Movie model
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
}, {tableName: 'votes'});

module.exports = Vote;
