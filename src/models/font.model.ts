import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({ tableName: 'fonts' })
export class Font extends Model<Font> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING(100),
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING(200),
    allowNull: false,
  })
  declare font_family: string;

  @Column({
    type: DataType.STRING(500),
    allowNull: true,
  })
  declare font_url: string | null;
}
