import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PoitypesService } from './poitypes.service.js';
import { CreatePoitypeDto } from './dto/create-poitype.dto.js';
import { UpdatePoitypeDto } from './dto/update-poitype.dto.js';

@Controller('poitypes')
export class PoitypesController {
  constructor(private readonly poitypesService: PoitypesService) {}

  @Post()
  create(@Body() createPoitypeDto: CreatePoitypeDto) {
    return this.poitypesService.create(createPoitypeDto);
  }

  @Get()
  findAll() {
    return this.poitypesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.poitypesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePoitypeDto: UpdatePoitypeDto) {
    return this.poitypesService.update(+id, updatePoitypeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.poitypesService.remove(+id);
  }
}
