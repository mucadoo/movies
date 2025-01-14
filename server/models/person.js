const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Person = sequelize.define('person', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        field: 'name'
    },
    posterLink: {
        type: DataTypes.STRING,
        field: 'poster_link'
    },
    resume: {
        type: DataTypes.TEXT,
        field: 'resume'
    },
    born: {
        type: DataTypes.DATE,
        field: 'born'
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
    tableName: 'people',
    underscored: true,
});

module.exports = Person;
