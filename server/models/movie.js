const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Movie = sequelize.define('movie', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        field: 'name'
    },
    year: {
        type: DataTypes.INTEGER,
        field: 'year'
    },
    runningTime: {
        type: DataTypes.INTEGER,
        field: 'running_time'
    },
    posterLink: {
        type: DataTypes.STRING,
        field: 'poster_link'
    },
    releaseDate: {
        type: DataTypes.DATE,
        field: 'release_date'
    },
    summaryText: {
        type: DataTypes.TEXT,
        field: 'summary_text'
    },
    storyline: {
        type: DataTypes.TEXT,
        field: 'storyline'
    },
    country: {
        type: DataTypes.STRING,
        field: 'country'
    },
    language: {
        type: DataTypes.STRING,
        field: 'language'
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
    tableName: 'movies',
    underscored: true,
});

module.exports = Movie;
