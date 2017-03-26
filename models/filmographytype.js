'use strict';
module.exports = function (sequelize, DataTypes) {
    var filmographyType = sequelize.define('filmographyType', {
        name: DataTypes.STRING
    }, {
        classMethods: {
            associate: function (models) {
                filmographyType.hasMany(models.filmography, {
                    foreignKey: 'filmographyTypeId',
                    as: 'filmographies',
                });
            }
        }
    });
    return filmographyType;
};