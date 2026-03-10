import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProdutoController } from './controller/produto.controller';
import { ProdutoService } from './services/produto.service';
import { Produto } from './entities/produto.entitiy';
import { CategoriaModule } from '../categoria/categoria.module';

@Module({
  imports: [TypeOrmModule.forFeature([Produto]),CategoriaModule],
  controllers: [ProdutoController],
  providers: [ProdutoService],
  exports: []
})
export class ProdutoModule {}