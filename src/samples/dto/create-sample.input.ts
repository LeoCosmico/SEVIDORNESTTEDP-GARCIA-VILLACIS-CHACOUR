import { InputType, Field } from '@nestjs/graphql';
import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsArray,
  IsDateString,
  ArrayNotEmpty,
} from 'class-validator';
import {
  SampleStatus,
  SampleProperty,
  ExplorationSector,
} from '../enums/sample.enums';

/**
 * DTO de entrada para registrar una nueva muestra planetaria.
 */
@InputType()
export class CreateSampleInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  title: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  description: string;

  @Field(() => SampleStatus)
  @IsEnum(SampleStatus)
  status: SampleStatus;

  @Field(() => [SampleProperty])
  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(SampleProperty, { each: true })
  properties: SampleProperty[];

  @Field()
  @IsDateString()
  collectionDate: string;

  @Field(() => ExplorationSector)
  @IsEnum(ExplorationSector)
  sector: ExplorationSector;
}