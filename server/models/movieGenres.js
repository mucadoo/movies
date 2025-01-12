'use strict';
module.exports = function (sequelize, DataTypes) {
    var filmography = sequelize.define('movieGenres', {}, {
		freezeTableName: true
	});
    return filmography;
};