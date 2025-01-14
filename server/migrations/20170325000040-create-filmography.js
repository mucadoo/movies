'use strict';
module.exports = {
    up: function (queryInterface, Sequelize) {
        return queryInterface.createTable('filmographies', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            movieId: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'movies',
                    key: 'id',
                },
            },
            personId: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'people',
                    key: 'id',
                },
            },
            filmographyTypeId: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'filmography_types',
                    key: 'id',
                },
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE
            }
        });
    },
    down: function (queryInterface, Sequelize) {
        return queryInterface.dropTable('filmography');
    }
};