var epilogue = require('epilogue'),
    http = require('http');

// Define your models
var model = require('./models/index');
var database = model.sequelize;

// Initialize server
var express = require('express'),
    bodyParser = require('body-parser');

var app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: false}));
app.use(function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT ,DELETE");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});
var server = http.createServer(app);

// Initialize epilogue
epilogue.initialize({
    app: app,
    sequelize: database
});

// Create REST resources
var movieResource = epilogue.resource({
    model: model.movie,
    endpoints: ['/movies', '/movies/:id'],
    associations: true,
    search: {
        param: 'searchNames',
        attributes: ['name']
    }
});

var genreResource = epilogue.resource({
    model: model.genre,
    endpoints: ['/genres', '/genres/:id'],
    associations: true
});

var voteResource = epilogue.resource({
    model: model.vote,
    endpoints: ['/votes', '/votes/:id'],
    associations: true
});

var filmography = epilogue.resource({
    model: model.filmography,
    endpoints: ['/filmographies', '/filmographies/:id'],
    associations: true
});

var personResource = epilogue.resource({
    model: model.person,
    endpoints: ['/people', '/people/:id'],
    associations: true,
    search: {
        param: 'searchNames',
        attributes: ['name']
    }
});

var filmographyTypeResource = epilogue.resource({
    model: model.filmographyType,
    endpoints: ['/filmographyTypes', '/filmographyTypes/:id'],
    associations: true
});

// Create database and listen
server.listen(3000, function () {
    var host = server.address().address,
        port = server.address().port;
    console.log('listening at http://%s:%s', host, port);
});