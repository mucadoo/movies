const express = require('express');
const bodyParser = require('body-parser');
const epilogue = require('epilogue');
const http = require('http');
const models = require('./models/index');
const sequelize = models.sequelize;

const app = express();
const router = express.Router();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});
app.use(router);

const server = http.createServer(app);

// Initialize epilogue
epilogue.initialize({
    app: app,
    sequelize: sequelize
});

// Create REST resources
const movieResource = epilogue.resource({
    model: models.movie,
    endpoints: ['/movies', '/movies/:id'],
    associations: true,
    search: {
        param: 'searchNames',
        attributes: ['name']
    }
});

const genreResource = epilogue.resource({
    model: models.genre,
    endpoints: ['/genres', '/genres/:id'],
    associations: true
});

const voteResource = epilogue.resource({
    model: models.vote,
    endpoints: ['/votes', '/votes/:id'],
    associations: true
});

const filmographyResource = epilogue.resource({
    model: models.filmography,
    endpoints: ['/filmographies', '/filmographies/:id'],
    associations: true
});

const personResource = epilogue.resource({
    model: models.person,
    endpoints: ['/people', '/people/:id'],
    associations: true,
    search: {
        param: 'searchNames',
        attributes: ['name']
    }
});

const filmographyTypeResource = epilogue.resource({
    model: models.filmographyType,
    endpoints: ['/filmographyTypes', '/filmographyTypes/:id'],
    associations: true
});

// Custom routes
router.delete('/movies/:id/genres', (req, res) => {
    models.movieGenres.destroy({ where: { movieId: req.params.id } })
        .then(todo => res.json(todo));
});

router.post('/movies/:id/genres', (req, res) => {
    let ret = "";
    Object.values(req.body).forEach(item => {
        models.genre.findOne({ where: { id: item.id } }).then(genre => {
            models.movie.findOne({ where: { id: req.params.id } }).then(movie => {
                movie.addGenre(genre).then(todo => ret += todo);
            });
        });
    });
    res.json(ret);
});

router.delete('/movies/:id/filmographies', (req, res) => {
    models.filmography.destroy({ where: { movieId: req.params.id } })
        .then(todo => res.json(todo));
});

router.post('/movies/:id/filmographies', (req, res) => {
    let ret = "";
    Object.values(req.body).forEach(item => {
        models.filmography.create({ movieId: req.params.id, personId: item.personId, filmographyTypeId: item.filmographyTypeId })
            .then(todo => ret += todo);
    });
    res.json(ret);
});

router.delete('/people/:id/filmographies', (req, res) => {
    models.filmography.destroy({ where: { personId: req.params.id } })
        .then(todo => res.json(todo));
});

router.post('/people/:id/filmographies', (req, res) => {
    let ret = "";
    Object.values(req.body).forEach(item => {
        models.filmography.create({ movieId: item.movieId, personId: req.params.id, filmographyTypeId: item.filmographyTypeId })
            .then(todo => ret += todo);
    });
    res.json(ret);
});

router.delete('/movies/:id/votes', (req, res) => {
    models.vote.destroy({ where: { movieId: req.params.id } })
        .then(todo => res.json(todo));
});

app.use(router);

// Start server
server.listen(3000, () => {
    console.log(`Server listening on port 3000`);
});
