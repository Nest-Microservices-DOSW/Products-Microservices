import {
  Controller,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { paginationdto } from 'src/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  @MessagePattern({cmd:`create`})
  create(@Payload() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @MessagePattern({cmd:`findAll`})
  // @Query, como es mensaje externo, igual se usa @Payload
  findAll(@Payload() paginationdto: paginationdto) {
    return this.productsService.findAll(paginationdto);
  }

  @MessagePattern({cmd:`findOne`})
  findOne(@Payload('id') id: string) {
    return this.productsService.findOne(+id);
  }

  @MessagePattern({cmd:`update`})
  update(
  //@Param('id') id: string, 
  //@Body() updateProductDto: UpdateProductDto
  @Payload() updateProductDto: UpdateProductDto) {
    return this.productsService.update(updateProductDto.id, updateProductDto);
  }

  @MessagePattern({cmd:`delete`})
  remove(@Payload('id') id: string) {
    return this.productsService.remove(+id);
  }
}
