import { InputType, PartialType } from '@nestjs/graphql';
import { CreateSampleInput } from './create-sample.input';

/**
 * DTO de entrada para actualizar parcialmente una muestra existente.
 */
@InputType()
export class UpdateSampleInput extends PartialType(CreateSampleInput) {}