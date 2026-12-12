import { type AniimoRef, Aniimos } from './aniimos.refs.ts'
import { ElementIds } from "../src/enums/elements.ts";
import { type FormId, FormIds } from "../src/enums/forms.ts";
import { HomelandAbilityIds } from "../src/enums/homeland-abilities.ts";
import { type RegionId, RegionIds } from '../src/enums/regions.ts'
import type { ElementAssignment, HomelandAbilityAssignment } from "../src/types/aniimo.ts";
import type { PartialPersonality } from '../src/types/personality.ts'

export interface AniimoFormSource {
  aniimo: AniimoRef;
  form: FormId;
  region: RegionId;
  elements: ElementAssignment[];
  home_abilities: HomelandAbilityAssignment[];
  fixed_personality?: PartialPersonality;
  image?: string;
}

export const aniimos: AniimoFormSource[] = [
  /* ─── Ветреные равнины ─── */
  /* ─── 001 - Искрокус ─── */
  {
    aniimo: Aniimos.Emberpup,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Emberpup,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 1 }, { id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Emberpup,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  /* ─── 002 - Пламешерст ─── */
  {
    aniimo: Aniimos.Flameruff,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  {
    aniimo: Aniimos.Flameruff,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 2 }, { id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  {
    aniimo: Aniimos.Flameruff,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  /* ─── 003 - Волкожог ─── */
  {
    aniimo: Aniimos.Scorchhowl,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Scorchhowl,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }, { id: ElementIds.Earth, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Scorchhowl,
    form: FormIds.Thunderstorm,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }, { id: ElementIds.Lightning, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Scorchhowl,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 4 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  {
    aniimo: Aniimos.Scorchhowl,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 004 - Пламеклык ───
  {
    aniimo: Aniimos.Inferlupa,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }, { id: ElementIds.Fire, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Inferlupa,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Dark, level: 4 }, { id: ElementIds.Fire, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 005 - Селестис ───
  {
    aniimo: Aniimos.Celestis,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  // ─── 006 - Стелларис ───
  {
    aniimo: Aniimos.Stellarys,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Stellarys,
    form: FormIds.Rainfall,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Stellarys,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 4 }, { id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 4 }],
  },
  // ─── 007 - Чайкуша ───
  {
    aniimo: Aniimos.Chirpi,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Chirpi,
    form: FormIds.Beach,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }, { id: ElementIds.Water, level: 1 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Chirpi,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }, { id: ElementIds.Grass, level: 1 }],
    home_abilities: [],
  },
  // ─── 008 - Кликуша ───
  {
    aniimo: Aniimos.Tromber,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Tromber,
    form: FormIds.Beach,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Tromber,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Grass, level: 2 }],
    home_abilities: [],
  },
  // ─── 009 - Крикуша ───
  {
    aniimo: Aniimos.Cornet,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Cornet,
    form: FormIds.Beach,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Cornet,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 4 }, { id: ElementIds.Lightning, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Cornet,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Grass, level: 2 }],
    home_abilities: [],
  },
  // ─── 010 - Каркуша ───
  {
    aniimo: Aniimos.Tubster,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Tubster,
    form: FormIds.Beach,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Tubster,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Grass, level: 2 }],
    home_abilities: [],
  },
  // ─── 011 - Ирис ───
  {
    aniimo: Aniimos.Iris,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Iris,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Iris,
    form: FormIds.Forest,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Iris,
    form: FormIds.Grassland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Iris,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Iris,
    form: FormIds.Plateau,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Iris,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  // ─── 012 - Ирисаль ───
  {
    aniimo: Aniimos.Irisal,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Irisal,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Irisal,
    form: FormIds.Forest,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Irisal,
    form: FormIds.Grassland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Irisal,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 4 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 4 }],
  },
  {
    aniimo: Aniimos.Irisal,
    form: FormIds.Plateau,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Irisal,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  // ─── 013 - Шустрик ───
  {
    aniimo: Aniimos.Skippy,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Skippy,
    form: FormIds.Flowerfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Skippy,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 1 }, { id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 014 - Шутник ───
  {
    aniimo: Aniimos.Pranky,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  {
    aniimo: Aniimos.Pranky,
    form: FormIds.Flowerfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  {
    aniimo: Aniimos.Pranky,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 2 }, { id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  // ─── 015 - Морозница ───
  {
    aniimo: Aniimos.Glacy,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Glacy,
    form: FormIds.Flowerfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Glacy,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Glacy,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 016 - Листик ───
  {
    aniimo: Aniimos.Leafy,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 017 - Пушинка ───
  {
    aniimo: Aniimos.Nimbi,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Nimbi,
    form: FormIds.Rainfall,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }, { id: ElementIds.Lightning, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Nimbi,
    form: FormIds.Cloudmist,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Nimbi,
    form: FormIds.Plateau,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }, { id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  // ─── 018 - Турбо ───
  {
    aniimo: Aniimos.Turbo,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Turbo,
    form: FormIds.Rainfall,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Lightning, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Turbo,
    form: FormIds.Cloudmist,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Turbo,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 4 }],
  },
  {
    aniimo: Aniimos.Turbo,
    form: FormIds.Plateau,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  // ─── 019 - Дрипл ───
  {
    aniimo: Aniimos.Dreaple,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  // ─── 020 - Бормотун ───
  {
    aniimo: Aniimos.Hummin,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Hummin,
    form: FormIds.Mountain,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [],
  },
  // ─── 021 - Ведунья ───
  {
    aniimo: Aniimos.Hexxin,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 2 }, { id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 2 }],
  },
  {
    aniimo: Aniimos.Hexxin,
    form: FormIds.Mountain,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 2 }, { id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 2 }],
  },
  {
    aniimo: Aniimos.Hexxin,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 4 }, { id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  // ─── 022 - Топотун ───
  {
    aniimo: Aniimos.Tuckin,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Tuckin,
    form: FormIds.Mountain,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }, { id: ElementIds.Earth, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 023 - Цветохват ───
  {
    aniimo: Aniimos.Budclaw,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 1 }, { id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Budclaw,
    form: FormIds.Mudflat,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Budclaw,
    form: FormIds.Beach,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Budclaw,
    form: FormIds.Bay,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 024 - Кустохват ───
  {
    aniimo: Aniimos.Shrubclaw,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }, { id: ElementIds.Grass, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Shrubclaw,
    form: FormIds.Mudflat,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Shrubclaw,
    form: FormIds.Beach,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Shrubclaw,
    form: FormIds.Bay,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 025 - Кристаллохват ───
  {
    aniimo: Aniimos.Geoclaw,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
    fixed_personality: { TF: "T" },
  },
  // ─── 026 - Искорка ───
  {
    aniimo: Aniimos.Sparki,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 2 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Sparki,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 2 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Sparki,
    form: FormIds.Forest,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 2 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Sparki,
    form: FormIds.Flowerfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 2 }],
    home_abilities: [],
  },
  // ─── 027 - Пламерион ───
  {
    aniimo: Aniimos.Flamerion,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Flamerion,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Flamerion,
    form: FormIds.Forest,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Flamerion,
    form: FormIds.Flowerfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [],
  },
  // ─── 028 - Бояка ───
  {
    aniimo: Aniimos.Flutternym,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Flutternym,
    form: FormIds.Flowerfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }, { id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Flutternym,
    form: FormIds.Nighttime,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }, { id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Flutternym,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }, { id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  // ─── 029 - Миражекрыл ───
  {
    aniimo: Aniimos.Gracewing,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Gracewing,
    form: FormIds.Flowerfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Grass, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Gracewing,
    form: FormIds.Nighttime,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Dark, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Gracewing,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Earth, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  // ─── 030 - Снокрыл ───
  {
    aniimo: Aniimos.Somniwing,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 4 }, { id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 4 }],
  },
  // ─── 031 - Эко ───
  {
    aniimo: Aniimos.Eko,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  // ─── 032 - Эклу ───
  {
    aniimo: Aniimos.Eklue,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  // ─── 033 - Бутоносец ───
  {
    aniimo: Aniimos.Budsquire,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  {
    aniimo: Aniimos.Budsquire,
    form: FormIds.Towerwood,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  // ─── 034 - Шпагошип ───
  {
    aniimo: Aniimos.Thornblade,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Thornblade,
    form: FormIds.Thunderstorm,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }, { id: ElementIds.Lightning, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Thornblade,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 4 }, { id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  {
    aniimo: Aniimos.Thornblade,
    form: FormIds.Towerwood,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  // ─── 035 - Мироцвет ───
  {
    aniimo: Aniimos.Melloblum,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
    fixed_personality: { TF: "F" },
  },
  {
    aniimo: Aniimos.Melloblum,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Grass, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
    fixed_personality: { TF: "F" },
  },
  // ─── 036 - Чирлимон ───
  {
    aniimo: Aniimos.Pomegg,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  {
    aniimo: Aniimos.Pomegg,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }, { id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  {
    aniimo: Aniimos.Pomegg,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  {
    aniimo: Aniimos.Pomegg,
    form: FormIds.Flowerfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  // ─── 037 - Помагавк ───
  {
    aniimo: Aniimos.Pomawk,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Pomawk,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Pomawk,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Pomawk,
    form: FormIds.Flowerfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Grass, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  // ─── 038 - Отдушечка ───
  {
    aniimo: Aniimos.Dewy,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }, { id: HomelandAbilityIds.Perfumery, level: 1 }],
  },
  // ─── 039 - Фрагрансье ───
  {
    aniimo: Aniimos.Fragrancier,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }, { id: HomelandAbilityIds.Perfumery, level: 3 }],
  },
  // ─── 040 - Когтис ───
  {
    aniimo: Aniimos.Wisptis,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  {
    aniimo: Aniimos.Wisptis,
    form: FormIds.Forest,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 1 }, { id: ElementIds.Grass, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  {
    aniimo: Aniimos.Wisptis,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 1 }, { id: ElementIds.Fire, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  // ─── 041 - Игнитис ───
  {
    aniimo: Aniimos.Ignitis,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Ignitis,
    form: FormIds.Forest,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }, { id: ElementIds.Grass, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Ignitis,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 4 }, { id: ElementIds.Fire, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  {
    aniimo: Aniimos.Ignitis,
    form: FormIds.Highland,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }, { id: ElementIds.Fire, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  // ─── 042 - Костесвод ───
  {
    aniimo: Aniimos.Bonesky,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Bonesky,
    form: FormIds.Nighttime,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Ice, level: 1 }, { id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 043 - Фенрир ───
  {
    aniimo: Aniimos.Fenrier,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  {
    aniimo: Aniimos.Fenrier,
    form: FormIds.Nighttime,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Ice, level: 2 }, { id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  // ─── 044 - Глинсера ───
  {
    aniimo: Aniimos.Glynsera,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Glynsera,
    form: FormIds.Nighttime,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Ice, level: 3 }, { id: ElementIds.Dark, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Glynsera,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Ice, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 045 - Вольт ───
  {
    aniimo: Aniimos.Bolty,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  {
    aniimo: Aniimos.Bolty,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  // ─── 046 - Разряд ───
  {
    aniimo: Aniimos.Blazen,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Blazen,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  {
    aniimo: Aniimos.Blazen,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  // ─── 047 - Белкулак ───
  {
    aniimo: Aniimos.Squarrel,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  // ─── 048 - Хвостобой ───
  {
    aniimo: Aniimos.Squashel,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 2 }],
  },
  // ─── 049 - Стесняша ───
  {
    aniimo: Aniimos.Susuta,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Susuta,
    form: FormIds.Nighttime,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  // ─── 050 - Ныряша ───
  {
    aniimo: Aniimos.Popota,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 2 }],
  },
  {
    aniimo: Aniimos.Popota,
    form: FormIds.Nighttime,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 2 }],
  },
  // ─── 051 - Нимфея ───
  {
    aniimo: Aniimos.Piopiota,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Piopiota,
    form: FormIds.Nighttime,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 3 }, { id: ElementIds.Dark, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
    fixed_personality: { EI: "E", JP: "P" },
  },
  // ─── 052 - Пухлея ───
  {
    aniimo: Aniimos.Panpanta,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Panpanta,
    form: FormIds.Nighttime,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
    fixed_personality: { EI: "I", JP: "J" },
  },
  {
    aniimo: Aniimos.Panpanta,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 4 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 4 }],
  },
  // ─── 053 - Шелли ───
  {
    aniimo: Aniimos.Shelly,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  // ─── 054 - Шелдон ───
  {
    aniimo: Aniimos.Sheldon,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 2 }],
  },
  // ─── 055 - Шерро ───
  {
    aniimo: Aniimos.Sherro,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Sherro,
    form: FormIds.Thunderstorm,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 3 }, { id: ElementIds.Lightning, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Sherro,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 4 }],
  },
  // ─── 056 - Балитл ───
  {
    aniimo: Aniimos.Baleetle,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Baleetle,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 1 }, { id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 057 - Валитл ───
  {
    aniimo: Aniimos.Waleetle,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Waleetle,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Waleetle,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Earth, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 058 - Камнюс ───
  {
    aniimo: Aniimos.Bouldus,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Bouldus,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 059 - Фентуфт ───
  {
    aniimo: Aniimos.Fentuft,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 060 - Фенмейн ───
  {
    aniimo: Aniimos.Fenmane,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Fenmane,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }, { id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  // ─── 061 - Шлемут ───
  {
    aniimo: Aniimos.Helmut,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Helmut,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 1 }, { id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Helmut,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 062 - Крутут ───
  {
    aniimo: Aniimos.Pawney,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Pawney,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Pawney,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Pawney,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 4 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 063 - Робкут ───
  {
    aniimo: Aniimos.Rookey,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Rookey,
    form: FormIds.Snowfield,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Rookey,
    form: FormIds.MountainWoods,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 064 - Кусинг ───
  {
    aniimo: Aniimos.Jawling,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Jawling,
    form: FormIds.Mountain,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 065 - Шлеминг ───
  {
    aniimo: Aniimos.Helmwhelp,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  {
    aniimo: Aniimos.Helmwhelp,
    form: FormIds.Mountain,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  // ─── 066 - Бронинг ───
  {
    aniimo: Aniimos.Helgon,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Helgon,
    form: FormIds.Mountain,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 067 - Горнинг ───
  {
    aniimo: Aniimos.Infergon,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Infergon,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Fire, level: 4 }, { id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 068 - Медвежик ───
  {
    aniimo: Aniimos.Cubbo,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 069 - Грызля ───
  {
    aniimo: Aniimos.Grizbo,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Grizbo,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 070 - Камешек ───
  {
    aniimo: Aniimos.Pebbling,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 071 - Лавазар ───
  {
    aniimo: Aniimos.Lavazar,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 2 }, { id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  // ─── 072 - Магмарекс ───
  {
    aniimo: Aniimos.Magmarex,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 3 }, { id: ElementIds.Earth, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Magmarex,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Fire, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 073 - Камнеспин ───
  {
    aniimo: Aniimos.Geodeback,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 2 }],
  },
  // ─── 074 - Шахтоспин ───
  {
    aniimo: Aniimos.Minespine,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 075 - Уютнит ───
  {
    aniimo: Aniimos.Cozite,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 076 - Байлит ───
  {
    aniimo: Aniimos.Bailite,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 077 - Лампадка ───
  {
    aniimo: Aniimos.Bulbly,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  // ─── 078 - Лучина ───
  {
    aniimo: Aniimos.Veilfloat,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 2 }],
  },
  // ─── 079 - Сияша ───
  {
    aniimo: Aniimos.Luminelle,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Luminelle,
    form: FormIds.Rainfall,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Luminelle,
    form: FormIds.Prismana,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  // ─── 080 - Фалу ───
  {
    aniimo: Aniimos.Fahloo,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [],
  },
  // ─── 081 - Эрлат ───
  {
    aniimo: Aniimos.Erlath,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [],
  },
  // ─── 082 - Ритмос ───
  {
    aniimo: Aniimos.Besauce,
    form: FormIds.Basic,
    region: RegionIds.WindyPlains,
    elements: [{ id: ElementIds.Lightning, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },

  // ─── Острова Шепотков ───
  // ─── 031 - Эко ───
  {
    aniimo: Aniimos.Eko,
    form: FormIds.Snowfield,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 1 }, { id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  {
    aniimo: Aniimos.Eko,
    form: FormIds.Coastal,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 1 }, { id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  // ─── 032 - Эклу ───
  {
    aniimo: Aniimos.Eklue,
    form: FormIds.Snowfield,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Eklue,
    form: FormIds.Coastal,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Eklue,
    form: FormIds.Prismana,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  // ─── 047 - Белкулак ───
  {
    aniimo: Aniimos.Squarrel,
    form: FormIds.Valley,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Fire, level: 1 }, { id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  {
    aniimo: Aniimos.Squarrel,
    form: FormIds.Coastal,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Fire, level: 1 }, { id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  // ─── 048 - Хвостобой ───
  {
    aniimo: Aniimos.Squashel,
    form: FormIds.Valley,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Fire, level: 3 }, { id: ElementIds.Dark, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 2 }],
  },
  {
    aniimo: Aniimos.Squashel,
    form: FormIds.Coastal,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Fire, level: 3 }, { id: ElementIds.Wind, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 2 }],
  },
  {
    aniimo: Aniimos.Squashel,
    form: FormIds.Prismana,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Fire, level: 4 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  // ─── 083 - Рифиш ───
  {
    aniimo: Aniimos.Reefish,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 1 }, { id: ElementIds.Water, level: 1 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Reefish,
    form: FormIds.Grotto,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 1 }, { id: ElementIds.Dark, level: 1 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Reefish,
    form: FormIds.Rainfall,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 1 }],
    home_abilities: [],
  },
  // ─── 084 - Коралис ───
  {
    aniimo: Aniimos.Coraliz,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Coraliz,
    form: FormIds.Grotto,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 3 }, { id: ElementIds.Dark, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Coraliz,
    form: FormIds.Rainfall,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 085 - Гипносыч ───
  {
    aniimo: Aniimos.Hypnowl,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 086 - Гипноу ───
  {
    aniimo: Aniimos.Mesmerowl,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 087 - Росинка ───
  {
    aniimo: Aniimos.Dewlop,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Dewlop,
    form: FormIds.Waterfall,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Dewlop,
    form: FormIds.Snowfield,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Dewlop,
    form: FormIds.Coastal,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }, { id: ElementIds.Dark, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 088 - Капелька ───
  {
    aniimo: Aniimos.Dewple,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Dewple,
    form: FormIds.Waterfall,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Dewple,
    form: FormIds.Snowfield,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Dewple,
    form: FormIds.Coastal,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }, { id: ElementIds.Dark, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 089 - Монетгейст ───
  {
    aniimo: Aniimos.Coinwisp,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Coinwisp,
    form: FormIds.Coraldune,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Dark, level: 1 }, { id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Coinwisp,
    form: FormIds.Snowfield,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Dark, level: 1 }, { id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  // ─── 090 - Кошмарик ───
  {
    aniimo: Aniimos.Pouchwisp,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Pouchwisp,
    form: FormIds.Coraldune,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Dark, level: 3 }, { id: ElementIds.Earth, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Pouchwisp,
    form: FormIds.Snowfield,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Dark, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Pouchwisp,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Dark, level: 4 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 4 }],
  },
  // ─── 091 - Листовечка ───
  {
    aniimo: Aniimos.Bubbeep,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Grass, level: 1 }, { id: ElementIds.Water, level: 1 }],
    home_abilities: [],
  },
  // ─── 092 - Милашечка ───
  {
    aniimo: Aniimos.Glameep,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Grass, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Glameep,
    form: FormIds.Tempest,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Grass, level: 3 }, { id: ElementIds.Wind, level: 2 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Glameep,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Grass, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [],
  },
  // ─── 093 - Шарикус ───
  {
    aniimo: Aniimos.Popapus,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Popapus,
    form: FormIds.Coastal,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  // ─── 094 - Гачапус ───
  {
    aniimo: Aniimos.Gachapus,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Gachapus,
    form: FormIds.Coastal,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Gachapus,
    form: FormIds.Prismana,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  // ─── 095 - Сахарок ───
  {
    aniimo: Aniimos.Sugarfish,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }, { id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Sugarfish,
    form: FormIds.Mountain,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 1 }, { id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }, { id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Sugarfish,
    form: FormIds.Springwater,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }, { id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  // ─── 096 - Сладкоежка ───
  {
    aniimo: Aniimos.Sugarslime,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }, { id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Sugarslime,
    form: FormIds.Mountain,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }, { id: ElementIds.Earth, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }, { id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Sugarslime,
    form: FormIds.Springwater,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }, { id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  // ─── 097 - Сластена ───
  {
    aniimo: Aniimos.Sugartini,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }, { id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Sugartini,
    form: FormIds.Prismana,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 4 }, { id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }, { id: HomelandAbilityIds.Leisure, level: 4 }],
  },
  // ─── 098 - Кувшинчик ───
  {
    aniimo: Aniimos.Lilipole,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [],
  },
  // ─── 099 - Лялия ───
  {
    aniimo: Aniimos.Scrubbit,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Scrubbit,
    form: FormIds.Rainfall,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Scrubbit,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal2,
    elements: [{ id: ElementIds.Water, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [],
  },
  // ─── 100 - Крокоступ ───
  {
    aniimo: Aniimos.Salabask,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Grass, level: 1 }, { id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 101 - Крокоряга ───
  {
    aniimo: Aniimos.Crocobask,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Grass, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 102 - Пыльценосец ───
  {
    aniimo: Aniimos.Puffby,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Puffby,
    form: FormIds.Valley,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Puffby,
    form: FormIds.Springwater,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 1 }, { id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  // ─── 103 - Шмелевяк ───
  {
    aniimo: Aniimos.Buffby,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Buffby,
    form: FormIds.Valley,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Buffby,
    form: FormIds.Springwater,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  // ─── 104 - Пчелонарх ───
  {
    aniimo: Aniimos.Royalby,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Royalby,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Wind, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }, { id: HomelandAbilityIds.Leisure, level: 4 }],
  },
  // ─── 105 - Пилорыб ───
  {
    aniimo: Aniimos.Saws,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 106 - Кругокусь ───
  {
    aniimo: Aniimos.Whirlbite,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Whirlbite,
    form: FormIds.Prismana,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [],
  },
  // ─── 107 - Задирак ───
  {
    aniimo: Aniimos.Prawnch,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Prawnch,
    form: FormIds.Reefspire,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }, { id: ElementIds.Earth, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  // ─── 108 - Джебстер ───
  {
    aniimo: Aniimos.Jabster,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }, { id: ElementIds.Dark, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Jabster,
    form: FormIds.Reefspire,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }, { id: ElementIds.Earth, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Jabster,
    form: FormIds.Prismana,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 4 }, { id: ElementIds.Lightning, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  {
    aniimo: Aniimos.Jabster,
    form: FormIds.Rainfall,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  // ─── 109 - Волнорез ───
  {
    aniimo: Aniimos.Jeglid,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Jeglid,
    form: FormIds.Tempest,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 1 }, { id: ElementIds.Wind, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 110 - Волнопрыск ───
  {
    aniimo: Aniimos.Jeburst,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Jeburst,
    form: FormIds.Tempest,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }, { id: ElementIds.Wind, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Jeburst,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Water, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 111 - Экрим ───
  {
    aniimo: Aniimos.Ekrim,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Dark, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Ekrim,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Dark, level: 4 }, { id: ElementIds.Fire, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  // ─── 112 - Лжеангел ───
  {
    aniimo: Aniimos.Malangel,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  {
    aniimo: Aniimos.Malangel,
    form: FormIds.Seacliff,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 1 }, { id: ElementIds.Lightning, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 1 }],
  },
  // ─── 113 - Лжевесера ───
  {
    aniimo: Aniimos.Malevsera,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Malevsera,
    form: FormIds.Seacliff,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }, { id: ElementIds.Lightning, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Malevsera,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal2,
    elements: [{ id: ElementIds.Ice, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  // ─── 114 - Щечик ───
  {
    aniimo: Aniimos.Cheekie,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Cheekie,
    form: FormIds.Tempest,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 1 }, { id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 115 - Ваввал ───
  {
    aniimo: Aniimos.Wavwal,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Wavwal,
    form: FormIds.Tempest,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 3 }, { id: ElementIds.Earth, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Wavwal,
    form: FormIds.Prismana,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Ice, level: 4 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 116 - Радиолитка ───
  {
    aniimo: Aniimos.Tempecho,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  {
    aniimo: Aniimos.Tempecho,
    form: FormIds.Coraldune,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 1 }],
  },
  // ─── 117 - Радиолюск ───
  {
    aniimo: Aniimos.Tempelody,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  {
    aniimo: Aniimos.Tempelody,
    form: FormIds.Coraldune,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Water, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 3 }],
  },
  // ─── 118 - Горшочник ───
  {
    aniimo: Aniimos.Jarley,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Jarley,
    form: FormIds.Snowfield,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 1 }, { id: ElementIds.Ice, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 119 - Джаргулья ───
  {
    aniimo: Aniimos.Jargoyle,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Jargoyle,
    form: FormIds.Snowfield,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 3 }, { id: ElementIds.Ice, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 120 - Керамик ───
  {
    aniimo: Aniimos.Jartillary,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Jartillary,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal2,
    elements: [{ id: ElementIds.Earth, level: 4 }, { id: ElementIds.Dark, level: 3 }],
    home_abilities: [],
  },
  // ─── 121 - Паропаха ───
  {
    aniimo: Aniimos.Stroop,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Fire, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 122 - Огнепаха ───
  {
    aniimo: Aniimos.Streap,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Streap,
    form: FormIds.Prismana,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Fire, level: 4 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 123 - Лавопаха ───
  {
    aniimo: Aniimos.Stromp,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  {
    aniimo: Aniimos.Stromp,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal2,
    elements: [{ id: ElementIds.Fire, level: 4 }, { id: ElementIds.Lightning, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },
  // ─── 124 - Крабдук ───
  {
    aniimo: Aniimos.Tressix,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Tressix,
    form: FormIds.Coraldune,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 1 }, { id: ElementIds.Water, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  {
    aniimo: Aniimos.Tressix,
    form: FormIds.Nighttime,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 1 }, { id: ElementIds.Dark, level: 1 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 1 }],
  },
  // ─── 125 - Крапер ───
  {
    aniimo: Aniimos.Stashix,
    form: FormIds.Basic,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Stashix,
    form: FormIds.Coraldune,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 3 }, { id: ElementIds.Water, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Stashix,
    form: FormIds.Nighttime,
    region: RegionIds.WhisperIslands,
    elements: [{ id: ElementIds.Earth, level: 3 }, { id: ElementIds.Dark, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Stashix,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal2,
    elements: [{ id: ElementIds.Earth, level: 4 }, { id: ElementIds.Fire, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 4 }],
  },

  // ─── Сувениры 1-го сезона ───
  // ─── 10001 - Ирисалис ───
  {
    aniimo: Aniimos.Irisalis,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Grass, level: 4 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 4 }],
  },
  // ─── 10002 - Танцомон ───
  {
    aniimo: Aniimos.Dazmand,
    form: FormIds.Basic,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Lightning, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  // ─── 10003 - Фульминтис ───
  {
    aniimo: Aniimos.Fulmintis,
    form: FormIds.Basic,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Lightning, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Fulmintis,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Lightning, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  // ─── 10004 - Молнепрыг ───
  {
    aniimo: Aniimos.Hoptail,
    form: FormIds.Basic,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Wind, level: 3 }, { id: ElementIds.Lightning, level: 2 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  // ─── 10006 - Гипнокрыл ───
  {
    aniimo: Aniimos.Hypnyto,
    form: FormIds.Basic,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Wind, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  {
    aniimo: Aniimos.Hypnyto,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Wind, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [],
  },
  // ─── 10007 - Грозопард ───
  {
    aniimo: Aniimos.Jaguaraun,
    form: FormIds.Basic,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Lightning, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 11001 - Дух дружбы ───
  {
    aniimo: Aniimos.Sparkelf,
    form: FormIds.Basic,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Fire, level: 3 }],
    home_abilities: [],
  },
  {
    aniimo: Aniimos.Sparkelf,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal1,
    elements: [{ id: ElementIds.Fire, level: 4 }],
    home_abilities: [],
  },

  // ─── Сувениры 2-го сезона ───
  // ─── 10008 - Хладобабочка ───
  {
    aniimo: Aniimos.Frostwingel,
    form: FormIds.Basic,
    region: RegionIds.Seasonal2,
    elements: [{ id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 3 }],
  },
  {
    aniimo: Aniimos.Frostwingel,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal2,
    elements: [{ id: ElementIds.Ice, level: 4 }, { id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Artisanship, level: 4 }],
  },
  // ─── 10009 - Трубач ───
  {
    aniimo: Aniimos.Conchkid,
    form: FormIds.Basic,
    region: RegionIds.Seasonal2,
    elements: [{ id: ElementIds.Ice, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
  },
  // ─── 10010 - Радиотилус ───
  {
    aniimo: Aniimos.Tempestra,
    form: FormIds.Prismana,
    region: RegionIds.Seasonal2,
    elements: [{ id: ElementIds.Water, level: 4 }],
    home_abilities: [{ id: HomelandAbilityIds.Leisure, level: 4 }],
  },

  // ─── Стартовые ───
  // ─── 99996 - Лунара ───
  {
    aniimo: Aniimos.Lunara,
    form: FormIds.Basic,
    region: RegionIds.Starter,
    elements: [{ id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
    fixed_personality: { EI: "I", SN: "S", TF: "T", JP: "J" },
  },
  // ─── 99998 - Гелион ───
  {
    aniimo: Aniimos.Helion,
    form: FormIds.Basic,
    region: RegionIds.Starter,
    elements: [{ id: ElementIds.Light, level: 3 }],
    home_abilities: [{ id: HomelandAbilityIds.Hauling, level: 3 }],
    fixed_personality: { EI: "E", SN: "N", TF: "F", JP: "P" },
  },
];
