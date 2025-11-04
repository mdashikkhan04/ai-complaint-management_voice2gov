import { IsString, IsOptional, IsObject } from 'class-validator';

export class CreateComplaintDto {
    @IsString()
    reportText: string;

    @IsOptional()
    @IsObject()
    reporter?: { name?: string; email?: string; phone?: string };

    @IsOptional()
    @IsString()
    location?: string;

    @IsOptional()
    @IsString()
    callbackUrl?: string;
}
