
export interface Treatment {
  type: 'Pharma' | 'AYUSH';
  medicine: string; // The text name of the medicine
  productId: string; // The ID from the products list
  cureTime: string;
}

export interface Disease {
  id: string;
  name: string;
  description: string;
  treatments: Treatment[];
}

export const diseaseData: Disease[] = [
  {
    id: 'common-cold',
    name: 'Common Cold',
    description: 'A viral infectious disease of the upper respiratory tract that primarily affects the respiratory mucosa of the nose, throat, sinuses, and larynx.',
    treatments: [
      { type: 'Pharma', medicine: 'Paracetamol', productId: 'paracetamol', cureTime: '7-10 days' },
      { type: 'Pharma', medicine: 'Ibuprofen', productId: 'ibuprofen', cureTime: '7-10 days' },
      { type: 'AYUSH', medicine: 'Tulsi (Holy Basil) tea', productId: 'tulsi', cureTime: '5-10 days' },
      { type: 'AYUSH', medicine: 'Dabur Honitus', productId: 'dabur_honitus', cureTime: '5-7 days' },
    ],
  },
  {
    id: 'influenza',
    name: 'Influenza (Flu)',
    description: 'An infectious disease caused by an influenza virus. Symptoms can be mild to severe.',
    treatments: [
      { type: 'Pharma', medicine: 'Oseltamivir', productId: 'oseltamivir', cureTime: '5-7 days with medication' },
      { type: 'Pharma', medicine: 'Paracetamol', productId: 'paracetamol', cureTime: 'Symptom relief' },
      { type: 'AYUSH', medicine: 'Guduchi (Giloy)', productId: 'guduchi', cureTime: '7-14 days, supportive care' },
      { type: 'AYUSH', medicine: 'Chyavanprash', productId: 'chyavanprash', cureTime: 'Supportive care' },
    ],
  },
  {
    id: 'headache',
    name: 'Headache',
    description: 'A pain in the head or upper neck. They can be a symptom of a number of different conditions of the head and neck.',
    treatments: [
      { type: 'Pharma', medicine: 'Aspirin', productId: 'aspirin', cureTime: 'Relief in 30-60 minutes' },
      { type: 'Pharma', medicine: 'Ibuprofen', productId: 'ibuprofen', cureTime: 'Relief in 30-60 minutes' },
      { type: 'Pharma', medicine: 'Paracetamol', productId: 'paracetamol', cureTime: 'Relief in 30-60 minutes' },
      { type: 'AYUSH', medicine: 'Brahmi', productId: 'brahmi', cureTime: 'Relief in 1-2 hours, depends on cause' },
    ],
  },
  {
    id: 'indigestion',
    name: 'Indigestion (Dyspepsia)',
    description: 'A persistent or recurrent pain or discomfort in the upper abdomen.',
    treatments: [
      { type: 'Pharma', medicine: 'Ranitidine', productId: 'ranitidine', cureTime: 'Relief in minutes to hours' },
      { type: 'Pharma', medicine: 'Omeprazole', productId: 'omeprazole', cureTime: 'Relief in minutes to hours' },
      { type: 'AYUSH', medicine: 'Pudin Hara', productId: 'pudin_hara', cureTime: 'Relief in 30-90 minutes' },
      { type: 'AYUSH', medicine: 'Zandu Pancharishta', productId: 'zandu_pancharishta', cureTime: 'Relief in 30-90 minutes' },
    ],
  },
  {
    id: 'hypertension',
    name: 'Hypertension (High Blood Pressure)',
    description: 'A long-term medical condition in which the blood pressure in the arteries is persistently elevated.',
    treatments: [
      { type: 'Pharma', medicine: 'Amlodipine', productId: 'amlodipine', cureTime: 'Lifelong management' },
      { type: 'Pharma', medicine: 'Losartan', productId: 'losartan', cureTime: 'Lifelong management' },
      { type: 'AYUSH', medicine: 'Sarpagandha', productId: 'sarpagandha', cureTime: 'Long-term management, supportive' },
      { type: 'AYUSH', medicine: 'Arjuna', productId: 'arjuna', cureTime: 'Long-term management, supportive' },
    ],
  },
  {
    id: 'type-2-diabetes',
    name: 'Type 2 Diabetes',
    description: 'A long-term metabolic disorder that is characterized by high blood sugar, insulin resistance, and relative lack of insulin.',
    treatments: [
      { type: 'Pharma', medicine: 'Metformin', productId: 'metformin', cureTime: 'Lifelong management' },
      { type: 'Pharma', medicine: 'Simvastatin', productId: 'simvastatin', cureTime: 'Lifelong management' },
      { type: 'AYUSH', medicine: 'Karela (Bitter Gourd)', productId: 'karela', cureTime: 'Long-term management, supportive' },
      { type: 'AYUSH', medicine: 'Amla', productId: 'amla', cureTime: 'Long-term management, supportive' },
    ],
  },
  {
    id: 'arthritis',
    name: 'Arthritis',
    description: 'Inflammation of one or more joints, causing pain and stiffness that can worsen with age.',
    treatments: [
      { type: 'Pharma', medicine: 'Diclofenac', productId: 'diclofenac', cureTime: 'Symptom management' },
      { type: 'AYUSH', medicine: 'Rumalaya Forte', productId: 'rumalaya_forte', cureTime: 'Long-term management, reduces inflammation' },
      { type: 'AYUSH', medicine: 'Ashwagandha', productId: 'ashwagandha', cureTime: 'Long-term management, reduces inflammation' },
    ],
  },
  {
    id: 'skin-allergies',
    name: 'Skin Allergies',
    description: 'An allergic reaction that manifests on the skin, often causing rashes, itching, and swelling.',
    treatments: [
      { type: 'Pharma', medicine: 'Cetirizine', productId: 'cetirizine', cureTime: 'Relief in hours to days' },
      { type: 'Pharma', medicine: 'Corticosteroid creams', productId: 'corticosteroid-cream', cureTime: 'Relief in hours to days' },
      { type: 'AYUSH', medicine: 'Neem', productId: 'neem', cureTime: 'Relief in 1-3 days, reduces irritation' },
    ],
  },
   {
    id: 'urinary-tract-infection',
    name: 'Urinary Tract Infection (UTI)',
    description: 'An infection in any part of your urinary system — your kidneys, ureters, bladder and urethra.',
    treatments: [
      { type: 'Pharma', medicine: 'Azithromycin', productId: 'azithromycin', cureTime: '3-7 days with antibiotics' },
      { type: 'AYUSH', medicine: 'Cystone', productId: 'cystone', cureTime: 'Supportive, can help prevent recurrence' },
    ],
  },
];
