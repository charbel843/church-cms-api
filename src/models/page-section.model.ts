import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Page } from './page.model';

@Table({ tableName: 'page_sections' })
export class PageSection extends Model<PageSection> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @ForeignKey(() => Page)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare pageId: number;

  @Column({
    type: DataType.STRING(80),
    allowNull: false,
  })
  declare type: string;

  @Column({
    type: DataType.JSONB,
    allowNull: false,
    defaultValue: {},
  })
  declare content: Record<string, unknown>;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare displayOrder: number;

  @BelongsTo(() => Page)
  declare page: Page;
}
