import { Injectable } from '@nestjs/common';
import { CreatePoisDto } from './dto/create-pois.dto.js';
import { UpdatePoisDto } from './dto/update-pois.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoisService {
  constructor(private readonly db: PrismaService) {}
    create(createPoisDto: CreatePoisDto) {
      return this.db.poi.create({
        data: createPoisDto
        
      });
    }
  
    findAll() {
      return this.db.poi.findMany();
    }
  
    async findOne(id: number) {
      return await this.db.poi.findUnique(
        {
          where: {id}
        }
      );
    }
  
    async update(id: number, updatePoisDto: UpdatePoisDto) {
      return await this.db.poi.update({
        where: {id},
        data: updatePoisDto
      });
    }
  
    async remove(id: number) {
      return await this.db.poi.delete({
        where: {id}
      });
    }
}
