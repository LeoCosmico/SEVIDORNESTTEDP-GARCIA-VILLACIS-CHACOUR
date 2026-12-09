import { ObjectType, Field, ID } from '@nestjs/graphql';
import {
  SampleStatus,
  SampleProperty,
  ExplorationSector,
} from '../enums/sample.enums';

/**
 * Entidad que representa una muestra geológica o anomalía biológica.
 */
@ObjectType({ description: 'Muestra científica recolectada en el planeta' })
export class Sample {
  @Field(() => ID, { description: 'Identificador único UUID de la muestra' })
  id: string;

  @Field({ description: 'Título descriptivo del hallazgo' })
  title: string;

  @Field({ description: 'Descripción detallada de la muestra' })
  description: string;

  @Field(() => SampleStatus, { description: 'Estado actual de procesamiento' })
  status: SampleStatus;

  @Field(() => [SampleProperty], { description: 'Lista de propiedades detectadas' })
  properties: SampleProperty[];

  @Field({ description: 'Fecha de recolección en formato ISO 8601' })
  collectionDate: string;

  @Field(() => ExplorationSector, { description: 'Sector o bioma donde fue hallada' })
  sector: ExplorationSector;
}