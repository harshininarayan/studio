export const products = [
  { id: 'paracetamol', name: 'Paracetamol' },
  { id: 'ashwagandha', name: 'Ashwagandha' },
  { id: 'ibuprofen', name: 'Ibuprofen' },
  { id: 'turmeric_capsules', name: 'Turmeric Capsules' },
  { id: 'vitamin_c', name: 'Vitamin C' },
  { id: 'amlodipine', name: 'Amlodipine' },
  { id: 'metformin', name: 'Metformin' },
  { id: 'atorvastatin', name: 'Atorvastatin' },
  { id: 'liv_52', name: 'Liv-52' },
  { id: 'chyavanprash', name: 'Chyavanprash' },
  { id: 'amoxicillin', name: 'Amoxicillin' },
  { id: 'losartan', name: 'Losartan' },
  { id: 'omeprazole', name: 'Omeprazole' },
  { id: 'simvastatin', name: 'Simvastatin' },
  { id: 'levothyroxine', name: 'Levothyroxine' },
  { id: 'brahmi', name: 'Brahmi' },
  { id: 'triphala', name: 'Triphala' },
  { id: 'septilin', name: 'Septilin' },
  { id: 'cetirizine', name: 'Cetirizine' },
  { id: 'diclofenac', name: 'Diclofenac' },
  { id: 'ranitidine', name: 'Ranitidine' },
  { id: 'azithromycin', name: 'Azithromycin' },
  { id: 'guduchi', name: 'Guduchi (Giloy)' },
  { id: 'neem', name: 'Neem' },
  { id: 'shatavari', name: 'Shatavari' },
  { id: 'tulsi', name: 'Tulsi (Holy Basil)' },
  { id: 'cystone', name: 'Cystone' },
  { id: 'gasex', name: 'Gasex' },
  { id: 'rumalaya_forte', name: 'Rumalaya Forte' },
  { id: 'himalaya_shilajit', name: 'Himalaya Shilajit' },
  { id: 'amrit_kalash', name: 'Amrit Kalash' },
  { id: 'dabur_honitus', name: 'Dabur Honitus' },
  { id: 'pudin_hara', name: 'Pudin Hara' },
  { id: 'zandu_pancharishta', name: 'Zandu Pancharishta' },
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
