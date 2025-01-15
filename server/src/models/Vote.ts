import {
    Table,
    Column,
    Model,
    DataType,
} from 'sequelize-typescript';

@Table({
    tableName: 'votes',
    underscored: true,
})
class Vote extends Model {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    id!: number;

    @Column(DataType.STRING)
    email!: string;

    @Column(DataType.INTEGER)
    grade!: number;

    @Column({
        type: DataType.INTEGER,
        references: {
            model: 'movies',
            key: 'id',
        },
        field: 'movie_id'
    })
    movieId!: number;
}

export default Vote;
