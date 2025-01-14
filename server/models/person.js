const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Person = sequelize.define('Person', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
    },
    poster_link: {
        type: DataTypes.STRING,
    },
    resume: {
        type: DataTypes.TEXT,
    },
    born: {
        type: DataTypes.DATE,
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
}, {tableName: 'people'});

module.exports = Person;
