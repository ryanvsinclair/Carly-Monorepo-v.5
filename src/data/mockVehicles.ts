import { Vehicle } from '@/types/vehicle';

export const mockVehicles: Vehicle[] = [
  {
    id: '1',
    title: '2021 Tesla Model 3',
    make: 'Tesla',
    model: 'Model 3',
    year: 2021,
    price: 42500,
    mileage: 15000,
    location: 'Los Angeles, CA',
    imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
  },
  {
    id: '2',
    title: '2022 Honda Civic',
    make: 'Honda',
    model: 'Civic',
    year: 2022,
    price: 28900,
    mileage: 8500,
    location: 'San Francisco, CA',
    imageUrl: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80',
  },
  {
    id: '3',
    title: '2020 BMW X5',
    make: 'BMW',
    model: 'X5',
    year: 2020,
    price: 58000,
    mileage: 22000,
    location: 'San Diego, CA',
    imageUrl: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80',
  },
  {
    id: '4',
    title: '2023 Ford F-150',
    make: 'Ford',
    model: 'F-150',
    year: 2023,
    price: 52000,
    mileage: 3000,
    location: 'Austin, TX',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80',
  },
  {
    id: '5',
    title: '2021 Audi A4',
    make: 'Audi',
    model: 'A4',
    year: 2021,
    price: 45000,
    mileage: 12000,
    location: 'Seattle, WA',
    imageUrl: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
  },
  {
    id: '6',
    title: '2022 Toyota Camry',
    make: 'Toyota',
    model: 'Camry',
    year: 2022,
    price: 32000,
    mileage: 9000,
    location: 'Portland, OR',
    imageUrl: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
  },
  {
    id: '7',
    title: '2020 Mercedes-Benz C-Class',
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2020,
    price: 48000,
    mileage: 18000,
    location: 'Miami, FL',
    imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
  },
  {
    id: '8',
    title: '2023 Mazda CX-5',
    make: 'Mazda',
    model: 'CX-5',
    year: 2023,
    price: 35500,
    mileage: 2000,
    location: 'Denver, CO',
    imageUrl: 'https://images.unsplash.com/photo-1552519507-e5e79fd55292?w=800&q=80',
  },
  {
    id: '9',
    title: '2021 Chevrolet Silverado',
    make: 'Chevrolet',
    model: 'Silverado',
    year: 2021,
    price: 48500,
    mileage: 16000,
    location: 'Dallas, TX',
    imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
  },
  {
    id: '10',
    title: '2022 Subaru Outback',
    make: 'Subaru',
    model: 'Outback',
    year: 2022,
    price: 38000,
    mileage: 7500,
    location: 'Boulder, CO',
    imageUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80',
  },
  {
    id: '11',
    title: '2020 Jeep Wrangler',
    make: 'Jeep',
    model: 'Wrangler',
    year: 2020,
    price: 42000,
    mileage: 25000,
    location: 'Phoenix, AZ',
    imageUrl: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800&q=80',
  },
  {
    id: '12',
    title: '2023 Hyundai Tucson',
    make: 'Hyundai',
    model: 'Tucson',
    year: 2023,
    price: 33500,
    mileage: 1500,
    location: 'Las Vegas, NV',
    imageUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80',
  },
];

export const makes = Array.from(new Set(mockVehicles.map(v => v.make))).sort();

export const getModelsForMake = (make: string): string[] => {
  if (!make) return [];
  return Array.from(new Set(mockVehicles.filter(v => v.make === make).map(v => v.model))).sort();
};

export const years = Array.from(new Set(mockVehicles.map(v => v.year))).sort((a, b) => b - a);

export const priceRanges = [
  { label: 'Under $30,000', min: 0, max: 30000 },
  { label: '$30,000 - $40,000', min: 30000, max: 40000 },
  { label: '$40,000 - $50,000', min: 40000, max: 50000 },
  { label: '$50,000+', min: 50000, max: Infinity },
];

export const locations = Array.from(new Set(mockVehicles.map(v => v.location))).sort();
