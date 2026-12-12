export const RegionIds = {
  /* Ветреные равнины */ WindyPlains: 'windy_plains',
  /* Острова Шепотков */ WhisperIslands: 'whisper_islands',
  /* Сувениры 1-го сезона */ Seasonal1: 'seasonal_1',
  /* Сувениры 2-го сезона */ Seasonal2: 'seasonal_2',
  /* Стартовые анимо */ Starter: 'starter',
} as const;

export type RegionId = (typeof RegionIds)[keyof typeof RegionIds];
