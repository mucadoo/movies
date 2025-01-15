import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import Filmography from './Filmography';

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

    @HasMany(() => Filmography)
    filmographies!: Filmography[];
}

export default FilmographyType;
