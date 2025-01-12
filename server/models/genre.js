'use strict';
module.exports = function (sequelize, DataTypes) {
    var genre = sequelize.define('genre', {
        name: DataTypes.STRING
    }, {
        classMethods: {
            associate: function (models) {
                genre.belongsToMany(models.movie, {
                    through: 'movieGenres',
                    foreignKey: 'genreId',
                    otherKey: 'movieId',
                    as: 'movies',
                });
            }
        }
    });
    return genre;
};