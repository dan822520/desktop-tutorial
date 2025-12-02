import { Request, Response, NextFunction } from 'express';
import sequelize from '../config/database';
import { AssetRepair, Asset, User } from '../models';
import { AppError } from '../middleware/errorHandler';
import { generateRepairNo } from '../utils/generator';

// 获取维修工单列表
export const getRepairs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 20, status, asset_id } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    const where: any = {};
    if (status) where.status = status;
    if (asset_id) where.asset_id = asset_id;

    const { count, rows } = await AssetRepair.findAndCountAll({
      where,
      limit: Number(limit),
      offset,
      include: [
        {
          model: Asset,
          as: 'asset',
          attributes: ['id', 'asset_id', 'name', 'org_id'],
          where:
            req.user && !req.user.roles.includes('SUPER_ADMIN')
              ? { org_id: req.user.org_id }
              : undefined
        },
        { model: User, as: 'reporter', attributes: ['id', 'real_name', 'phone'] },
        { model: User, as: 'repairer', attributes: ['id', 'real_name', 'phone'] }
      ],
      order: [['created_at', 'DESC']]
    });

    res.json({
      data: {
        list: rows,
        total: count,
        page: Number(page),
        limit: Number(limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// 创建报修
export const createRepair = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      asset_id,
      level,
      description,
      can_continue_use
    } = req.body;

    if (!asset_id || !description) {
      throw new AppError('资产和故障描述不能为空', 400);
    }

    const transaction = await sequelize.transaction();
    try {
      const asset = await Asset.findByPk(asset_id, { transaction });
      if (!asset) {
        throw new AppError('资产不存在', 404);
      }

      if (req.user && !req.user.roles.includes('SUPER_ADMIN') && asset.org_id !== req.user.org_id) {
        throw new AppError('无权报修其他组织的资产', 403);
      }

      const repair_no = generateRepairNo();

      const repair = await AssetRepair.create(
        {
          repair_no,
          asset_id,
          report_user_id: req.user!.id,
          level: level || '一般',
          description,
          can_continue_use: Boolean(can_continue_use),
          status: '待派单'
        },
        { transaction }
      );

      // 如果不能继续使用，更新资产状态
      if (!can_continue_use) {
        await asset.update({ status: '维修中' }, { transaction });
      }

      await transaction.commit();

      res.status(201).json({
        message: '报修已提交',
        data: repair
      });
    } catch (error) {
      await transaction.rollback();
      throw error;
    }

  } catch (error) {
    next(error);
  }
};

// 派单
export const assignRepair = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { repair_user_id } = req.body;

    if (!repair_user_id) {
      throw new AppError('请选择维修人员', 400);
    }

    const repair = await AssetRepair.findByPk(id, {
      include: [{ model: Asset, as: 'asset' }]
    });
    if (!repair) {
      throw new AppError('维修工单不存在', 404);
    }

    const asset = repair.get('asset') as Asset;
    if (req.user && !req.user.roles.includes('SUPER_ADMIN') && asset?.org_id !== req.user.org_id) {
      throw new AppError('无权操作其他组织的工单', 403);
    }

    if (repair.status !== '待派单') {
      throw new AppError('该工单已派单', 400);
    }

    await repair.update({
      assign_user_id: req.user!.id,
      repair_user_id,
      status: '待维修'
    });

    res.json({ message: '派单成功' });
  } catch (error) {
    next(error);
  }
};

// 完成维修
export const completeRepair = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { result, used_parts, cost } = req.body;

    const repair = await AssetRepair.findByPk(id, {
      include: [{ model: Asset, as: 'asset' }]
    });

    if (!repair) {
      throw new AppError('维修工单不存在', 404);
    }

    if (!['待维修', '维修中'].includes(repair.status)) {
      throw new AppError('该工单状态不允许完成', 400);
    }

    const asset = repair.get('asset') as Asset;
    if (req.user && !req.user.roles.includes('SUPER_ADMIN') && asset?.org_id !== req.user.org_id) {
      throw new AppError('无权操作其他组织的工单', 403);
    }

    const transaction = await sequelize.transaction();
    try {
      await repair.update(
        {
          result,
          used_parts,
          cost,
          repair_finish_time: new Date(),
          status: '已完成'
        },
        { transaction }
      );

      // 更新资产状态
      await asset.update({ status: '在用' }, { transaction });

      await transaction.commit();

      res.json({ message: '维修已完成' });
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  } catch (error) {
    next(error);
  }
};
