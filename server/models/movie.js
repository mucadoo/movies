'use strict';
module.exports = function(sequelize, DataTypes) {
  var movie = sequelize.define('movie', {
    name: DataTypes.STRING,
    year: DataTypes.INTEGER,
    running_time: DataTypes.INTEGER,
    poster_link: DataTypes.STRING,
    release_date: DataTypes.DATE,
    summary_text: DataTypes.STRING,
    storyline: DataTypes.STRING,
    country: DataTypes.STRING,
    language: DataTypes.STRING
  }, {
    classMethods: {
      associate: function(models) {
        // associations can be defined here
      }
    }
  });
  return movie;
};