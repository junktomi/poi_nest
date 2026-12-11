import { Module } from '@nestjs/common';
import { PoisService } from './pois.service.js';
import { PoisController } from './pois.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [PoisController],
  providers: [PoisService],
})
export class PoisModule {}
