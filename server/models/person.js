'use strict';
module.exports = function (sequelize, DataTypes) {
    var person = sequelize.define('person', {
        name: DataTypes.STRING,
        posterLink: DataTypes.STRING,
        resume: DataTypes.STRING,
        born: DataTypes.DATE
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