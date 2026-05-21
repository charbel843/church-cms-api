import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Site } from './site.model';

@Table({ tableName: 'layout_settings' })
export class LayoutSetting extends Model<LayoutSetting> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @ForeignKey(() => Site)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare siteId: number;

  @Column({
    type: DataType.STRING(80),
    allowNull: true,
  })
  declare theme: string | null;

  @Column({
    type: DataType.STRING(20),
    allowNull: true,
  })
  declare primaryColor: string | null;

  @Column({
    type: DataType.STRING(20),
    allowNull: true,
  })
  declare secondaryColor: string | null;

  @Column({
    type: DataType.STRING(120),
    allowNull: true,
  })
  declare fontFamily: string | null;

  @BelongsTo(() => Site)
  declare site: Site;
}
