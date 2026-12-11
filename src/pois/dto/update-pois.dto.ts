import { PartialType } from '@nestjs/mapped-types';
import { CreatePoisDto } from './create-pois.dto.js';

export class UpdatePoisDto extends PartialType(CreatePoisDto) {}
