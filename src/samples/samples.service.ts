import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Sample } from './entities/sample.entity';
import { CreateSampleInput } from './dto/create-sample.input';
import { UpdateSampleInput } from './dto/update-sample.input';
import {
  SampleStatus,
  SampleProperty,
  ExplorationSector,
} from './enums/sample.enums';

/**
 * Servicio encargado de gestionar el ciclo de vida de las muestras científicas.
 */
@Injectable()
export class SamplesService {
  private readonly logger = new Logger(SamplesService.name);
  private samples: Sample[] = [
    {
      id: uuidv4(),
      title: 'Cristal de Xenón Pulsante',
      description: 'Fragmento mineral con emisión térmica constante.',
      status: SampleStatus.CATALOGED,
      properties: [SampleProperty.CRYSTALLINE, SampleProperty.RADIOACTIVE],
      collectionDate: '2026-12-08T10:30:00.000Z',
      sector: ExplorationSector.CRATER_NORTE,
    },
  ];

  /**
   * Obtiene todas las muestras registradas en la base científica.
   * @returns Arreglo de muestras.
   */
  findAll(): Sample[] {
    return this.samples;
  }

  /**
   * Busca una muestra específica por su identificador único.
   * @param id UUID de la muestra.
   * @returns La muestra encontrada.
   * @throws NotFoundException si el ID no existe.
   */
  findOne(id: string): Sample {
    const sample = this.samples.find((item) => item.id === id);
    if (!sample) {
      throw new NotFoundException(`Muestra con ID "${id}" no encontrada.`);
    }
    return sample;
  }

  /**
   * Registra una nueva muestra en el catálogo.
   * @param createSampleInput Datos validados de la nueva muestra.
   * @returns La muestra creada con su UUID asignado.
   */
  create(createSampleInput: CreateSampleInput): Sample {
    const newSample: Sample = {
      id: uuidv4(),
      ...createSampleInput,
    };
    this.samples.push(newSample);
    this.logger.log(
      `Nueva muestra catalogada: ${newSample.title} [${newSample.id}]`,
    );
    return newSample;
  }

  /**
   * Actualiza los datos de una muestra existente.
   * @param id UUID de la muestra a modificar.
   * @param updateSampleInput Campos a actualizar.
   * @returns La muestra actualizada.
   */
  update(id: string, updateSampleInput: UpdateSampleInput): Sample {
    const existingSample = this.findOne(id);
    const updatedSample: Sample = {
      ...existingSample,
      ...updateSampleInput,
    };
    const index = this.samples.findIndex((item) => item.id === id);
    this.samples[index] = updatedSample;
    this.logger.log(`Muestra actualizada: ${id}`);
    return updatedSample;
  }

  /**
   * Elimina permanentemente una muestra del sistema.
   * @param id UUID de la muestra a eliminar.
   * @returns La muestra que fue eliminada.
   */
  remove(id: string): Sample {
    const sampleToRemove = this.findOne(id);
    this.samples = this.samples.filter((item) => item.id !== id);
    this.logger.warn(`Muestra eliminada del registro: ${id}`);
    return sampleToRemove;
  }
}
