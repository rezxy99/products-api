

import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import type { Product } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
  ) {}

  @Get()
  findAll(): Product[] {
    return this.productsService.findAll();
  }

  @Get('available')
  findAvailable(): Product[] {
    return this.productsService.findAvailable();
  }

  @Get('category/:category')
  findByCategory(
    @Param('category') category: string,
  ): Product[] {
    return this.productsService.findByCategory(category);
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ): Product | { message: string } {
    const product = this.productsService.findOne(
      parseInt(id),
    );

    if (!product) {
      return {
        message: `Product with ID ${id} not found`,
      };
    }

    return product;
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Body()
    createProductDto: Omit<Product, 'id' | 'createdAt'>,
  ): 
  Product {
    return this.productsService.create(
      createProductDto,
    );
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body()
    updateData: Partial<
      Omit<Product, 'id' | 'createdAt'>
    >,
  ): Product | { message: string } {
    const updatedProduct =
      this.productsService.update(
        parseInt(id),
        updateData,
      );

    if (!updatedProduct) {
      return {
        message: `Product with ID ${id} not found`,
      };
    }

    return updatedProduct;
  }

  @Delete(':id')
  delete(
    @Param('id') id: string,
  ): { message: string } {
    const deleted =
      this.productsService.delete(
        parseInt(id),
      );

    if (!deleted) {
      return {
        message: `Product with ID ${id} not found`,
      };
    }

    return {
      message: `Product with ID ${id} successfully deleted`,
    };
  }
}