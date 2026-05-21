import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { PageSection } from './page-section.model';
import { Site } from './site.model';

@Table({ tableName: 'pages' })
export class Page extends Model<Page> {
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
    type: DataType.STRING(150),
    allowNull: false,
  })
  declare title: string;

  @Column({
    type: DataType.STRING(150),
    allowNull: false,
  })
  declare slug: string;

  @Column({
    type: DataType.STRING(40),
    allowNull: false,
    defaultValue: 'draft',
  })
  declare status: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare displayOrder: number;

  @BelongsTo(() => Site)
  declare site: Site;

  @HasMany(() => PageSection)
  declare sections: PageSection[];
}