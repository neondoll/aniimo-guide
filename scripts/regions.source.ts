import { RegionIds } from '../src/enums/regions.ts';
import type { Region } from '../src/types/region.ts';

export const regions: Region[] = [
  { id: RegionIds.WindyPlains, name: 'Ветреные равнины', order: 1 },
  { id: RegionIds.WhisperIslands, name: 'Острова Шепотков', order: 2 },
  { id: RegionIds.Seasonal1, name: 'Сувениры 1-го сезона', order: 3 },
  { id: RegionIds.Seasonal2, name: 'Сувениры 2-го сезона', order: 4 },
  { id: RegionIds.Starter, name: 'Стартовые анимо', order: 5 },
];
