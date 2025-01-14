const sequelize = require('../config/database');

const Movie = require('./movie');
const Person = require('./person');
const Vote = require('./vote');
const Genre = require('./genre');
const MovieGenre = require('./movieGenre');
const Filmography = require('./filmography');
const FilmographyType = require('./filmographyType');

// Relationships
Movie.belongsToMany(Genre, { through: MovieGenre, foreignKey: 'movieId' });
Genre.belongsToMany(Movie, { through: MovieGenre, foreignKey: 'genreId' });

Movie.belongsToMany(Person, { through: Filmography, foreignKey: 'movieId' });
Person.belongsToMany(Movie, { through: Filmography, foreignKey: 'personId' });
Person.belongsToMany(FilmographyType, { through: Filmography, foreignKey: 'personId' });
Movie.belongsToMany(FilmographyType, { through: Filmography, foreignKey: 'movieId' });

Filmography.belongsTo(Movie, { foreignKey: 'movieId' });
Filmography.belongsTo(Person, { foreignKey: 'personId' });
Filmography.belongsTo(FilmographyType, { foreignKey: 'filmographyTypeId' });

Movie.hasMany(Filmography, { foreignKey: 'movieId' });
Person.hasMany(Filmography, { foreignKey: 'personId' });

module.exports = {
    sequelize,
    Movie,
    Person,
    Vote,
    Genre,
    MovieGenre,
    Filmography,
    FilmographyType
};
