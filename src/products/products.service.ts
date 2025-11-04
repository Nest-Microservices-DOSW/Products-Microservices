import { BadRequestException, Injectable, Logger, NotFoundException, OnModuleInit, Query } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { paginationdto } from 'src/common';

@Injectable()
export class ProductsService extends PrismaClient implements OnModuleInit {

  private readonly logger = new Logger(`ProductsService`);

  async onModuleInit() {
    await this.$connect();
    this.logger.log(`Database connected`)
  }
  create(_createProductDto: CreateProductDto) {
    this.logger.log(`Trying to create product`)
    return this.product.create({
      data: _createProductDto
    });
  }

  async findAll(paginationdto: paginationdto) {

    const { page, limit } = paginationdto;
    const total = await this.product.count({
      where: {available:true}
    });
    const lastPage = Math.round(total / limit)

    if (page > lastPage) {
      throw new BadRequestException(`Page is out of range. Max range: ${lastPage}`);
    }

    return {
      data: await this.product.findMany({
        where: {
          available: true,
        },
        skip: ((page - 1) * (limit + 1)),
        take: (limit + 1)
      }),
      meta: {
        total: total,
        page: page,
        lastPage: lastPage,
      }
    }
  }

  async findOne(id: number) {
    const product =  await this.product.findUnique({
      where: { id: id, available: true }
    })
    if (!product){
      throw new NotFoundException(`Product with Id ${id} not found`);
    }
    return product;
  }

  async update(id: number, _updateProductDto: UpdateProductDto) {
    const {id: __, ...data } = _updateProductDto;
    await this.findOne(id);
    return await this.product.update({
      where: {id},
      data: _updateProductDto
    });

  }

  async remove(id: number) {
    // soft delete implemented =)
    await this.findOne(id);

    return await this.product.update({
      where: {id:id},
      data: {
        available: false,
      }
    })
  }
}
