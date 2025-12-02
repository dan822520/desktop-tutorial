import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

class InventoryTaskAsset extends Model {
  public id!: number;
  public task_id!: number;
  public asset_id!: number;
  public is_scanned!: boolean;
  public readonly created_at!: Date;
}

InventoryTaskAsset.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    task_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      comment: '盘点任务ID'
    },
    asset_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      comment: '资产ID'
    },
    is_scanned: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      comment: '是否已盘点'
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  },
  {
    sequelize,
    tableName: 'inventory_task_asset',
    timestamps: false
  }
);

export default InventoryTaskAsset;
