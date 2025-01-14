'use strict';
module.exports = {
    up: function(queryInterface, Sequelize) {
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
                field: 'movie_id'
            },
            personId: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'people',
                    key: 'id',
                },
                field: 'person_id'
            },
            filmographyTypeId: {
                type: Sequelize.INTEGER,
                references: {
                    model: 'filmography_types',
                    key: 'id',
                },
                field: 'filmography_type_id'
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
                field: 'created_at'
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
                field: 'updated_at'
            }
        });
    },
    down: function(queryInterface, Sequelize) {
        return queryInterface.dropTable('filmographies');
    }
};
