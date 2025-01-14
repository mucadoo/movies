const express = require('express');
const cors = require('cors');
const finale = require('finale-rest');
const http = require('http');
const models = require('./models/index');
const sequelize = models.sequelize;

const app = express();
const router = express.Router();

app.use(cors()); // Using cors package for CORS handling
app.use(express.json()); // Built-in body parsing
app.use(express.urlencoded({ extended: false })); // Built-in body parsing

app.use(router);

const server = http.createServer(app);

// Initialize Finale
finale.initialize({
    app: app,
    sequelize: sequelize
});

// Create REST resources with Finale
const movieResource = finale.resource({
    model: models.movie,
    endpoints: ['/movies', '/movies/:id'],
    search: {
        param: 'searchNames',
        attributes: ['name']
    }
});

const genreResource = finale.resource({
    model: models.genre,
    endpoints: ['/genres', '/genres/:id']
});

const voteResource = finale.resource({
    model: models.vote,
    endpoints: ['/votes', '/votes/:id']
});

const filmographyResource = finale.resource({
    model: models.filmography,
    endpoints: ['/filmographies', '/filmographies/:id']
});

const personResource = finale.resource({
    model: models.person,
    endpoints: ['/people', '/people/:id'],
    search: {
        param: 'searchNames',
        attributes: ['name']
    }
});

const filmographyTypeResource = finale.resource({
    model: models.filmographyType,
    endpoints: ['/filmographyTypes', '/filmographyTypes/:id']
});

// Custom routes
router.delete('/movies/:id/genres', (req, res) => {
    models.movieGenres.destroy({ where: { movieId: req.params.id } })
        .then(todo => res.json(todo))
        .catch(err => res.status(500).json({ error: err.message }));
});

router.post('/movies/:id/genres', async (req, res) => {
    try {
        let ret = [];
        for (const item of Object.values(req.body)) {
            const genre = await models.genre.findOne({ where: { id: item.id } });
            const movie = await models.movie.findOne({ where: { id: req.params.id } });
            const result = await movie.addGenre(genre);
            ret.push(result);
        }
        res.json(ret);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/movies/:id/filmographies', (req, res) => {
    models.filmography.destroy({ where: { movieId: req.params.id } })
        .then(todo => res.json(todo))
        .catch(err => res.status(500).json({ error: err.message }));
});

router.post('/movies/:id/filmographies', async (req, res) => {
    try {
        let ret = [];
        for (const item of Object.values(req.body)) {
            const result = await models.filmography.create({ movieId: req.params.id, personId: item.personId, filmographyTypeId: item.filmographyTypeId });
            ret.push(result);
        }
        res.json(ret);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/people/:id/filmographies', (req, res) => {
    models.filmography.destroy({ where: { personId: req.params.id } })
        .then(todo => res.json(todo))
        .catch(err => res.status(500).json({ error: err.message }));
});

router.post('/people/:id/filmographies', async (req, res) => {
    try {
        let ret = [];
        for (const item of Object.values(req.body)) {
            const result = await models.filmography.create({ movieId: item.movieId, personId: req.params.id, filmographyTypeId: item.filmographyTypeId });
            ret.push(result);
        }
        res.json(ret);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/movies/:id/votes', (req, res) => {
    models.vote.destroy({ where: { movieId: req.params.id } })
        .then(todo => res.json(todo))
        .catch(err => res.status(500).json({ error: err.message }));
});

app.use(router);

// Start server
sequelize.sync().then(() => {
    server.listen(3000, () => {
        console.log('Server listening on port 3000');
    });
});
