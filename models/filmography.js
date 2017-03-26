'use strict';
module.exports = function (sequelize, DataTypes) {
    var filmography = sequelize.define('filmography', {}, {
        classMethods: {
            associate: function (models) {
                filmography.belongsTo(models.person, {
                    foreignKey: 'personId',
                    as: 'person',
                });
                filmography.belongsTo(models.movie, {
                    foreignKey: 'movieId',
                    as: 'movie',
                });
                filmography.belongsTo(models.filmographyType, {
                    foreignKey: 'filmographyTypeId',
                    as: 'filmographyType',
                });
            }
        }
    });
    return filmography;
};