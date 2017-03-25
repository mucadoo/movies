'use strict';
module.exports = function (sequelize, DataTypes) {
    var vote = sequelize.define('vote', {
        email: DataTypes.STRING,
        grade: DataTypes.INTEGER
    }, {
        classMethods: {
            associate: function (models) {
                vote.belongsTo(models.movie, {
                    foreignKey: 'movieId',
                    as: 'movie',
                });
            }
        }
    });
    return vote;
};