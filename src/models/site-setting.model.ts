import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'site_settings',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class SiteSetting extends Model<SiteSetting> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING(500),
    allowNull: true,
  })
  declare logo_url: string | null;

  @Column({
    type: DataType.STRING(7),
    allowNull: true,
  })
  declare primary_color: string | null;

  @Column({
    type: DataType.STRING(7),
    allowNull: true,
  })
  declare secondary_color: string | null;

  @Column({
    type: DataType.STRING(7),
    allowNull: true,
  })
  declare accent_color: string | null;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  declare selected_font_id: number | null;
}
