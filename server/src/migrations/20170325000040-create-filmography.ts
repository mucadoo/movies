import { QueryInterface, DataTypes } from 'sequelize';

export default {
    up: async (queryInterface: QueryInterface): Promise<void> => {
        await queryInterface.createTable('filmographies', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: DataTypes.INTEGER
            },
            movieId: {
                type: DataTypes.INTEGER,
                references: {
                    model: 'movies',
                    key: 'id',
                },
                field: 'movie_id'
            },
            personId: {
                type: DataTypes.INTEGER,
                references: {
                    model: 'people',
                    key: 'id',
                },
                field: 'person_id'
            },
            filmographyTypeId: {
                type: DataTypes.INTEGER,
                references: {
                    model: 'filmography_types',
                    key: 'id',
                },
                field: 'filmography_type_id'
            },
            createdAt: {
                allowNull: false,
                type: DataTypes.DATE,
                field: 'created_at'
            },
            updatedAt: {
                allowNull: false,
                type: DataTypes.DATE,
                field: 'updated_at'
            }
        });
    },
    down: async (queryInterface: QueryInterface): Promise<void> => {
        await queryInterface.dropTable('filmographies');
    }
};
