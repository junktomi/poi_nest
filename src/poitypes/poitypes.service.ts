import { Injectable } from '@nestjs/common';
import { CreatePoitypeDto } from './dto/create-poitype.dto.js';
import { UpdatePoitypeDto } from './dto/update-poitype.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoitypesService {
  constructor(private readonly db: PrismaService) {}
    create(createPoitypeDto: CreatePoitypeDto) {
      return this.db.poiType.create({
        data: {
          type: createPoitypeDto.type
        }
      });
    }
  
    findAll() {
      return this.db.poiType.findMany();
    }
  
    async findOne(id: number) {
      return await this.db.poiType.findUnique(
        {
          where: {id}
        }
      );
    }
  
    async update(id: number, updatePoitypeDto: UpdatePoitypeDto) {
      return await this.db.poiType.update({
        where: {id},
        data: updatePoitypeDto
      });
    }
  
    async remove(id: number) {
      return await this.db.poiType.delete({
        where: {id}
      });
    }
}
