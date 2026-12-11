import { Injectable } from '@nestjs/common';
import { CreateTownDto } from './dto/create-town.dto.js';
import { UpdateTownDto } from './dto/update-town.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TownsService {
  constructor(private readonly db: PrismaService) {}
  create(createTownDto: CreateTownDto) {
    return this.db.town.create({
      data: {
        name: createTownDto.name,
        population: createTownDto.population,
        area: createTownDto.area
      }
    });
  }

  findAll() {
    return this.db.town.findMany();
  }

  async findOne(id: number) {
    return await this.db.town.findUnique(
      {
        where: {id}
      }
    );
  }

  async update(id: number, updateTownDto: UpdateTownDto) {
    return await this.db.town.update({
      where: {id},
      data: updateTownDto
    });
  }

  async remove(id: number) {
    return await this.db.town.delete({
      where: {id}
    });
  }
}
