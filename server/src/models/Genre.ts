import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
    tableName: 'filmography_types',
    underscored: true,
})
class FilmographyType extends Model<FilmographyType> {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    id!: number;

    @Column(DataType.STRING)
    name!: string;
}

export default FilmographyType;
