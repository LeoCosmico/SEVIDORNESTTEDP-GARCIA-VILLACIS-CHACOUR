import { registerEnumType } from '@nestjs/graphql';

/**
 * Estados posibles de una muestra en la base científica.
 */
export enum SampleStatus {
  QUARANTINED = 'Quarantined',
  SCANNING = 'Scanning',
  CATALOGED = 'Cataloged',
  DECOMMISSIONED = 'Decommissioned',
}

/**
 * Propiedades físicas o biológicas detectadas en la muestra.
 */
export enum SampleProperty {
  RADIOACTIVE = 'Radioactive',
  ORGANIC = 'Organic',
  CRYSTALLINE = 'Crystalline',
  VOLATILE = 'Volatile',
}

/**
 * Sectores o biomas de exploración planetaria.
 */
export enum ExplorationSector {
  CRATER_NORTE = 'Cráter Norte',
  SUBSUELO_ALPHA = 'Subsuelo Alpha',
  ZONA_ABISAL = 'Zona Abisal',
}

registerEnumType(SampleStatus, { name: 'SampleStatus' });
registerEnumType(SampleProperty, { name: 'SampleProperty' });
registerEnumType(ExplorationSector, { name: 'ExplorationSector' });