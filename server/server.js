require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const movieRoutes = require('./routes/movieRoutes');
const personRoutes = require('./routes/personRoutes');
const voteRoutes = require('./routes/voteRoutes');
const filmographyRoutes = require('./routes/filmographyRoutes');
const winston = require('winston');

const app = express();

// Use CORS middleware
app.use(cors({
    origin: 'http://localhost:4200', // Allow requests from this origin
}));

app.use(express.json());
app.use('/api', movieRoutes);
app.use('/api', personRoutes);
app.use('/api', voteRoutes);
app.use('/api', filmographyRoutes);

// Logger setup
const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp(),
        winston.format.printf(({ timestamp, level, message }) => `${timestamp} ${level}: ${message}`)
    ),
    transports: [new winston.transports.Console()]
});

const startServer = async () => {
    try {
        await sequelize.authenticate();
        logger.info('Database connected!');

        app.listen(process.env.APP_PORT, () => {
            logger.info(`Server is running on port ${process.env.APP_PORT}`);
        });
    } catch (err) {
        logger.error('Unable to connect to the database:', err);
    }
};

startServer();
