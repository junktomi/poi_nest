import { PartialType } from '@nestjs/mapped-types';
import { CreatePoitypeDto } from './create-poitype.dto.js';

export class UpdatePoitypeDto extends PartialType(CreatePoitypeDto) {}
