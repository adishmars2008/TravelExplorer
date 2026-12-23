export type PageRoute = 'home' | 'places' | 'place-detail' | 'tips' | 'about' | 'contact';

export interface PlaceImage {
  id: string;
  url: string;
  caption: string;
  isUserAdded?: boolean;
}

export interface TeaSpot {
  name: string;
  specialty: string;
  timing: string;
  priceInr: number;
}

export interface PlaceBudget {
  stayAndEntry: number;
  food: number;
  teaAndSnacks: number;
  localTransport: number;
  totalPerPerson: number;
}

export interface Place {
  id: string;
  name: string;
  regionLabel: string;
  shortDescription: string;
  fullDescription: string;
  bestTimeToVisit: string;
  idealDuration: string;
  bestTimeOfDay: string;
  budgetRangeLabel: string;
  budget: PlaceBudget;
  hiddenGems: string[];
  localFood: string[];
  teaSpots: TeaSpot[];
  images: PlaceImage[];
}

export interface TravelTip {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
}
