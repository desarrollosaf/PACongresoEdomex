import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Monitoreo } from 'src/database/entities/monitoreo.entity';
import { Op } from 'sequelize';

const PAGE_SIZE = 10;

@Injectable()
export class MonitoreoService {
  constructor(
    @InjectModel(Monitoreo)
    private monitoreoModel: typeof Monitoreo,
  ) {}

  async findAll(page: number = 1, q?: string) {
    const safePage = Number.isFinite(page) && page > 0 ? page : 1;
    const offset = (safePage - 1) * PAGE_SIZE;

    // Búsqueda opcional por título, medio o texto de la nota.
    const termino = typeof q === 'string' ? q.trim().slice(0, 100) : '';
    const where = termino
      ? {
          [Op.or]: ['titulo', 'medio', 'texto'].map((campo) => ({
            [campo]: { [Op.like]: `%${termino.replace(/[\\%_]/g, '\\$&')}%` },
          })),
        }
      : undefined;

    const { count, rows } = await this.monitoreoModel.findAndCountAll({
      where,
      order: [['fecha', 'DESC']],
      limit: PAGE_SIZE,
      offset,
    });

    return {
      data: rows,
      total: count,
      page: safePage,
      pageSize: PAGE_SIZE,
      totalPages: Math.ceil(count / PAGE_SIZE),
    };
  }
}
