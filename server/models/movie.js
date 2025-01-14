const {DataTypes} = require('sequelize');
const sequelize = require('../config/database');

const Movie = sequelize.define('Movie', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
    },
    year: {
        type: DataTypes.INTEGER,
    },
    running_time: {
        type: DataTypes.INTEGER,
    },
    poster_link: {
        type: DataTypes.STRING,
    },
    release_date: {
        type: DataTypes.DATE,
    },
    summary_text: {
        type: DataTypes.TEXT,
    },
    storyline: {
        type: DataTypes.TEXT,
    },
    country: {
        type: DataTypes.STRING,
    },
    language: {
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
}, {tableName: 'movies'});

module.exports = Movie;
