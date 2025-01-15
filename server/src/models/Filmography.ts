import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import Movie from './Movie';
import Person from './Person';
import FilmographyType from './FilmographyType';

@Table({
    tableName: 'filmographies',
    underscored: true,
})
class Filmography extends Model<Filmography> {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    id!: number;

    @ForeignKey(() => Movie)
    @Column(DataType.INTEGER)
    movieId!: number;

    @ForeignKey(() => Person)
    @Column(DataType.INTEGER)
    personId!: number;

    @ForeignKey(() => FilmographyType)
    @Column(DataType.INTEGER)
    filmographyTypeId!: number;

    @BelongsTo(() => Movie)
    movie!: Movie;

    @BelongsTo(() => Person)
    person!: Person;

    @BelongsTo(() => FilmographyType)
    filmographyType!: FilmographyType;
}

export default Filmography;
