import { IsString,  MinLength } from "class-validator";

export class CreatePoitypeDto {
    @IsString()
    @MinLength(2)
    type: string
}
