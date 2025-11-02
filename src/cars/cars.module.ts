import { Module } from '@nestjs/common';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';

@Module({
  controllers: [CarsController],
  providers: [CarsService],
  exports: [CarsService],//exponer el servicio para usar en seedm osea fuera de este modulo
})
export class CarsModule {}
