export interface Vehicle {
  id: string;
  title: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  location: string;
  imageUrl: string;
  isSaved?: boolean;
}

export interface FilterState {
  make: string;
  model: string;
  year: string;
  priceRange: string;
  location: string;
}
