export type SpotCategory = 'hidden-gem' | 'local-food' | 'tea-spot';

export type TamilRegion =
  | 'Hill Country'
  | 'Coast & Delta'
  | 'Temple Heartland'
  | 'Chettinad & South'
  | 'Chennai & North';

export type BudgetFilter = 'all' | 'under-500' | '500-1200' | 'over-1200';

export type ArtworkMotif =
  | 'mountain-contour'
  | 'coastal-wave'
  | 'temple-gopuram'
  | 'tea-terrace'
  | 'tile-geometry'
  | 'brass-tumbler';

export interface DestinationImage {
  id: string;
  url: string;
  caption: string;
  isUserAdded?: boolean;
  addedAt?: string;
}

export interface TeaSpot {
  name: string;
  specialty: string;
  timing: string;
  priceInr: number;
  note: string;
}

export interface BudgetBreakdown {
  entry: number;
  food: number;
  teaAndSnacks: number;
  localTransport: number;
  totalPerPerson: number;
}

export interface Destination {
  id: string;
  name: string;
  tamilName?: string;
  district: string;
  region: TamilRegion;
  category: SpotCategory;
  summary: string;
  description: string;
  bestTimeOfDay: string;
  visitingHours: string;
  bestSeason: string;
  durationHours: number;
  durationLabel: string;
  crowdTip: string;
  budget: BudgetBreakdown;
  localFoodHighlights: string[];
  teaSpots: TeaSpot[];
  images: DestinationImage[];
  motif: ArtworkMotif;
  coordinatesLabel: string;
  isCustom?: boolean;
}
