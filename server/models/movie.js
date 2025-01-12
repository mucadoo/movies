'use strict';
module.exports = function (sequelize, DataTypes) {
    var movie = sequelize.define('movie', {
        name: DataTypes.STRING,
        year: DataTypes.INTEGER,
        running_time: DataTypes.INTEGER,
        poster_link: DataTypes.STRING,
        release_date: DataTypes.DATEONLY,
        summary_text: DataTypes.TEXT,
        storyline: DataTypes.TEXT,
        country: DataTypes.STRING,
        language: DataTypes.STRING
    }, {
        classMethods: {
            associate: function (models) {
                movie.hasMany(models.vote, {
                    foreignKey: 'movieId',
                    as: 'votes',
                });
                movie.belongsToMany(models.genre, {
                    through: 'movieGenres',
                    foreignKey: 'movieId',
                    otherKey: 'genreId',
                    as: 'genres',
                });
                movie.hasMany(models.filmography, {
                    foreignKey: 'movieId',
                    as: 'filmographies',
                });
            }
        }
    });
    return movie;
};