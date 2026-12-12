import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { SamplesService } from './samples.service';
import { CreateSampleInput } from './dto/create-sample.input';
import { UpdateSampleInput } from './dto/update-sample.input';
import { Sample } from './entities/sample.entity';

/**
 * Controlador REST para la gestión de muestras planetarias.
 */
@Controller('api/samples')
export class SamplesController {
  constructor(private readonly samplesService: SamplesService) {}

  /** Lista todas las muestras disponibles. */
  @Get()
  findAll(): Sample[] {
    return this.samplesService.findAll();
  }

  /** Consulta una muestra por ID. */
  @Get(':id')
  findOne(@Param('id') id: string): Sample {
    return this.samplesService.findOne(id);
  }

  /** Crea una nueva muestra. */
  @Post()
  create(@Body() createSampleDto: CreateSampleInput): Sample {
    return this.samplesService.create(createSampleDto);
  }

  /** Actualiza parcialmente una muestra. */
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateSampleDto: UpdateSampleInput,
  ): Sample {
    return this.samplesService.update(id, updateSampleDto);
  }

  /** Elimina una muestra por ID. */
  @Delete(':id')
  remove(@Param('id') id: string): Sample {
    return this.samplesService.remove(id);
  }
}
