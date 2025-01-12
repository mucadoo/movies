module.exports = {
    development: {
        username: process.env.DB_USERNAME || "postgres",
        password: process.env.DB_PASSWORD || "admin",
        database: process.env.DB_NAME || "movies",
        host: process.env.DB_HOST || "postgres",
        port: process.env.DB_PORT || 5432,
        dialect: "postgres"
    },
    test: {
        username: process.env.DB_USERNAME || "postgres",
        password: process.env.DB_PASSWORD || "admin",
        database: process.env.DB_NAME || "movies",
        host: process.env.DB_HOST || "postgres",
        port: process.env.DB_PORT || 5432,
        dialect: "postgres"
    },
    production: {
        username: process.env.DB_USERNAME || "postgres",
        password: process.env.DB_PASSWORD || "admin",
        database: process.env.DB_NAME || "movies",
        host: process.env.DB_HOST || "postgres",
        port: process.env.DB_PORT || 5432,
        dialect: "postgres"
    }
};
