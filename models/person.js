'use strict';
module.exports = function (sequelize, DataTypes) {
    var person = sequelize.define('person', {
        name: DataTypes.STRING,
        poster_link: DataTypes.STRING,
        resume: DataTypes.TEXT,
        born: DataTypes.DATEONLY
    }, {
        classMethods: {
            associate: function (models) {
                person.hasMany(models.filmography, {
                    foreignKey: 'personId',
                    as: 'filmographies',
                });
            }
        }
    });
    return person;
};