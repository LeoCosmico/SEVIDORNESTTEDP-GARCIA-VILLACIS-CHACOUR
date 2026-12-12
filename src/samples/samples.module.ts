import { Module } from '@nestjs/common';
import { SamplesService } from './samples.service';
import { SamplesController } from './samples.controller';
import { SamplesResolver } from './samples.resolver';

/**
 * Módulo de dominio para muestras geológicas y anomalías biológicas.
 */
@Module({
  controllers: [SamplesController],
  providers: [SamplesService, SamplesResolver],
})
export class SamplesModule {}
