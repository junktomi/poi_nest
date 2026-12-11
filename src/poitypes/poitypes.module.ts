import { Module } from '@nestjs/common';
import { PoitypesService } from './poitypes.service.js';
import { PoitypesController } from './poitypes.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [PoitypesController],
  providers: [PoitypesService],
})
export class PoitypesModule {}
