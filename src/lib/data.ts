export type Product = {
  id: string;
  name: string;
  type: 'Pharma' | 'AYUSH';
};

export const products: Product[] = [
  // Pharma
  { id: 'paracetamol', name: 'Paracetamol', type: 'Pharma' },
  { id: 'ibuprofen', name: 'Ibuprofen', type: 'Pharma' },
  { id: 'amlodipine', name: 'Amlodipine', type: 'Pharma' },
  { id: 'metformin', name: 'Metformin', type: 'Pharma' },
  { id: 'atorvastatin', name: 'Atorvastatin', type: 'Pharma' },
  { id: 'amoxicillin', name: 'Amoxicillin', type: 'Pharma' },
  { id: 'losartan', name: 'Losartan', type: 'Pharma' },
  { id: 'omeprazole', name: 'Omeprazole', type: 'Pharma' },
  { id: 'simvastatin', name: 'Simvastatin', type: 'Pharma' },
  { id: 'levothyroxine', name: 'Levothyroxine', type: 'Pharma' },
  { id: 'cetirizine', name: 'Cetirizine', type: 'Pharma' },
  { id: 'diclofenac', name: 'Diclofenac', type: 'Pharma' },
  { id: 'ranitidine', name: 'Ranitidine', type: 'Pharma' },
  { id: 'azithromycin', name: 'Azithromycin', type: 'Pharma' },
  { id: 'oseltamivir', name: 'Oseltamivir', type: 'Pharma' },
  { id: 'aspirin', name: 'Aspirin', type: 'Pharma' },
  { id: 'corticosteroid-cream', name: 'Corticosteroid Cream', type: 'Pharma' },

  // AYUSH
  { id: 'ashwagandha', name: 'Ashwagandha', type: 'AYUSH' },
  { id: 'turmeric_capsules', name: 'Turmeric Capsules', type: 'AYUSH' },
  { id: 'vitamin_c', name: 'Vitamin C', type: 'AYUSH' }, // Often grouped with supplements
  { id: 'liv_52', name: 'Liv-52', type: 'AYUSH' },
  { id: 'chyavanprash', name: 'Chyavanprash', type: 'AYUSH' },
  { id: 'brahmi', name: 'Brahmi', type: 'AYUSH' },
  { id: 'triphala', name: 'Triphala', type: 'AYUSH' },
  { id: 'septilin', name: 'Septilin', type: 'AYUSH' },
  { id: 'guduchi', name: 'Guduchi (Giloy)', type: 'AYUSH' },
  { id: 'neem', name: 'Neem', type: 'AYUSH' },
  { id: 'shatavari', name: 'Shatavari', type: 'AYUSH' },
  { id: 'tulsi', name: 'Tulsi (Holy Basil)', type: 'AYUSH' },
  { id: 'cystone', name: 'Cystone', type: 'AYUSH' },
  { id: 'gasex', name: 'Gasex', type: 'AYUSH' },
  { id: 'rumalaya_forte', name: 'Rumalaya Forte', type: 'AYUSH' },
  { id: 'himalaya_shilajit', name: 'Himalaya Shilajit', type: 'AYUSH' },
  { id: 'amrit_kalash', name: 'Amrit Kalash', type: 'AYUSH' },
  { id: 'dabur_honitus', name: 'Dabur Honitus', type: 'AYUSH' },
  { id: 'pudin_hara', name: 'Pudin Hara', type: 'AYUSH' },
  { id: 'zandu_pancharishta', name: 'Zandu Pancharishta', type: 'AYUSH' },
  { id: 'sarpagandha', name: 'Sarpagandha', type: 'AYUSH' },
  { id: 'arjuna', name: 'Arjuna', type: 'AYUSH' },
  { id: 'karela', name: 'Karela (Bitter Gourd)', type: 'AYUSH' },
  { id: 'amla', name: 'Amla', type: 'AYUSH' },
];

export const locations = [
  { id: 'ny', name: 'New York' },
  { id: 'mumbai', name: 'Mumbai' },
  { id: 'london', name: 'London' },
  { id: 'tokyo', name: 'Tokyo' },
  { id: 'paris', name: 'Paris' },
  { id: 'sydney', name: 'Sydney' },
  { id: 'dubai', name: 'Dubai' },
  { id: 'singapore', name: 'Singapore' },
  { id: 'delhi', name: 'Delhi' },
  { id: 'bangalore', name: 'Bangalore' },
  { id: 'chennai', name: 'Chennai' },
  { id: 'kolkata', name: 'Kolkata' },
  { id: 'chicago', name: 'Chicago' },
  { id: 'berlin', name: 'Berlin' },
  { id: 'toronto', name: 'Toronto' },
  { id: 'moscow', name: 'Moscow' },
];

export const timeframes = [
  { id: 'weekly', name: 'Weekly' },
  { id: 'monthly', name: 'Monthly' },
  { id: 'quarterly', name: 'Quarterly' },
];

const generateDemandData = (product: {id: string}, location: {id: string}) => {
  const data = [];
  const baseDemand = Math.random() * 500 + 100;
  for (let i = 0; i < 12; i++) {
    const month = i + 1;
    const date = `2024-${String(month).padStart(2, '0')}`;
    const seasonalFactor = Math.sin((i / 12) * 2 * Math.PI) * 0.3 + 1;
    const randomNoise = (Math.random() - 0.5) * 0.2;
    const demand = Math.round(baseDemand * seasonalFactor * (1 + randomNoise));
    data.push({
      date,
      product: product.id,
      location: location.id,
      predictedDemand: demand,
    });
  }
  return data;
}

export const forecastData = products.flatMap(product => 
  locations.flatMap(location => generateDemandData(product, location))
);

export type ForecastDataPoint = typeof forecastData[0];
