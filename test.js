//sequelize model:create --name movie --attributes name:string,year:integer,runningTime:integer,posterLink:string,releaseDate:date,summaryText:string,storyline:string,country:string,language:string
//sequelize model:create --name vote --attributes email:string,grade:integer
//sequelize model:create --name genre --attributes name:string
//sequelize model:create --name person --attributes name:string,posterLink:string,resume:string,born:date
//sequelize model:create --name filmographyType --attributes name:string
//sequelize model:create --name filmography

const Movie = require('./server/models').movie;
const Vote = require('./server/models').vote;
const Genre = require('./server/models').genre;
const Person = require('./server/models').person;
const Filmography = require('./server/models').filmography;
const FilmographyType = require('./server/models').filmographyType;

Filmography.findOne({where: {id: 2}}).then(function(film) {
    FilmographyType.create(name: 'Ator').then(function(film) {

    });
});

Filmography.findOne({where: {id: 2}}).then(film =>
    FilmographyType.create({name: 'Ator'}).then(filmtype =>
    film.setFilmographyType(filmtype)));
Filmography.findOne({where: {id: 2}}).then(film =>
Person.create(name: 'Samuel').then(person =>
film.setPerson(person)));