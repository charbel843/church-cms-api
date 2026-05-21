import {
  Table,
  Column,
  Model,
  DataType,
  HasMany,
} from 'sequelize-typescript';
import { LayoutSetting } from './layout-setting.model';
import { Page } from './page.model';

@Table({ tableName: 'sites' })
export class Site extends Model<Site> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING(120),
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING(120),
    allowNull: false,
    unique: true,
  })
  declare slug: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  declare domain: string | null;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  })
  declare isActive: boolean;

  @HasMany(() => LayoutSetting)
  declare layoutSettings: LayoutSetting[];

  @HasMany(() => Page)
  declare pages: Page[];
}
