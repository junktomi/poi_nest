import { IsNumber, IsString,   Max,   Min } from "class-validator"

export class CreatePoisDto {
    @IsString()
    @Min(3)
    name: string
    // -90-90
    @IsNumber()
    @Min(-90)
    @Max(90)
    latitude: number
    // -180-180
    @IsNumber()
    @Min(-180)
    @Max(180)
    longitude: number
    @IsNumber()
    typeId: number
    @IsNumber()
    townId: number
}
