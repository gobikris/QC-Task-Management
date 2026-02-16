import { IsString, IsOptional } from 'class-validator';

export class ApproveChecklistDto {

  @IsString()
  comment: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;

}
