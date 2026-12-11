import { PartialType } from '@nestjs/mapped-types';
import { CreateTownDto } from './create-town.dto.js';

export class UpdateTownDto extends PartialType(CreateTownDto) {}
