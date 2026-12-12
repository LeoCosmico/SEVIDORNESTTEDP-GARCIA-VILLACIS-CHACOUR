import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { SamplesService } from './samples.service';
import { Sample } from './entities/sample.entity';
import { CreateSampleInput } from './dto/create-sample.input';
import { UpdateSampleInput } from './dto/update-sample.input';

/**
 * Resolver GraphQL que expone Queries y Mutations sobre las muestras científicas.
 */
@Resolver(() => Sample)
export class SamplesResolver {
  constructor(private readonly samplesService: SamplesService) {}

  /** Consulta todas las muestras vía GraphQL. */
  @Query(() => [Sample], { name: 'samples' })
  findAll(): Sample[] {
    return this.samplesService.findAll();
  }

  /** Consulta una muestra por ID vía GraphQL. */
  @Query(() => Sample, { name: 'sample' })
  findOne(@Args('id', { type: () => ID }) id: string): Sample {
    return this.samplesService.findOne(id);
  }

  /** Crea una nueva muestra vía GraphQL. */
  @Mutation(() => Sample)
  createSample(
    @Args('createSampleInput') createSampleInput: CreateSampleInput,
  ): Sample {
    return this.samplesService.create(createSampleInput);
  }

  /** Edita una muestra existente vía GraphQL. */
  @Mutation(() => Sample)
  updateSample(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateSampleInput') updateSampleInput: UpdateSampleInput,
  ): Sample {
    return this.samplesService.update(id, updateSampleInput);
  }

  /** Elimina una muestra vía GraphQL. */
  @Mutation(() => Sample)
  removeSample(@Args('id', { type: () => ID }) id: string): Sample {
    return this.samplesService.remove(id);
  }
}
