
export interface Treatment {
  type: 'Pharma' | 'AYUSH';
  medicine: string;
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
      { type: 'Pharma', medicine: 'Decongestants, Pain Relievers (Ibuprofen/Paracetamol)', cureTime: '7-10 days' },
      { type: 'AYUSH', medicine: 'Tulsi (Holy Basil) tea, Ginger-Honey mixture, Steam Inhalation with Eucalyptus oil', cureTime: '5-10 days' },
    ],
  },
  {
    id: 'influenza',
    name: 'Influenza (Flu)',
    description: 'An infectious disease caused by an influenza virus. Symptoms can be mild to severe.',
    treatments: [
      { type: 'Pharma', medicine: 'Antiviral drugs (Oseltamivir), Rest', cureTime: '5-7 days with medication' },
      { type: 'AYUSH', medicine: 'Guduchi (Giloy), Turmeric milk, Chyavanprash', cureTime: '7-14 days, supportive care' },
    ],
  },
  {
    id: 'headache',
    name: 'Headache',
    description: 'A pain in the head or upper neck. They can be a symptom of a number of different conditions of the head and neck.',
    treatments: [
      { type: 'Pharma', medicine: 'Aspirin, Ibuprofen, or Paracetamol', cureTime: 'Relief in 30-60 minutes' },
      { type: 'AYUSH', medicine: 'Peppermint oil application, Ginger tea, Brahmi', cureTime: 'Relief in 1-2 hours, depends on cause' },
    ],
  },
  {
    id: 'indigestion',
    name: 'Indigestion (Dyspepsia)',
    description: 'A persistent or recurrent pain or discomfort in the upper abdomen.',
    treatments: [
      { type: 'Pharma', medicine: 'Antacids (e.g., Ranitidine, Omeprazole)', cureTime: 'Relief in minutes to hours' },
      { type: 'AYUSH', medicine: 'Pudin Hara, Zandu Pancharishta, Ajwain (Carom seeds) with warm water', cureTime: 'Relief in 30-90 minutes' },
    ],
  },
  {
    id: 'hypertension',
    name: 'Hypertension (High Blood Pressure)',
    description: 'A long-term medical condition in which the blood pressure in the arteries is persistently elevated.',
    treatments: [
      { type: 'Pharma', medicine: 'Amlodipine, Losartan (long-term management)', cureTime: 'Lifelong management' },
      { type: 'AYUSH', medicine: 'Sarpagandha, Arjuna, Garlic, dietary changes, yoga', cureTime: 'Long-term management, supportive' },
    ],
  },
  {
    id: 'type-2-diabetes',
    name: 'Type 2 Diabetes',
    description: 'A long-term metabolic disorder that is characterized by high blood sugar, insulin resistance, and relative lack of insulin.',
    treatments: [
      { type: 'Pharma', medicine: 'Metformin, Simvastatin (long-term management)', cureTime: 'Lifelong management' },
      { type: 'AYUSH', medicine: 'Karela (Bitter Gourd) juice, Cinnamon, Amla, dietary changes', cureTime: 'Long-term management, supportive' },
    ],
  },
  {
    id: 'arthritis',
    name: 'Arthritis',
    description: 'Inflammation of one or more joints, causing pain and stiffness that can worsen with age.',
    treatments: [
      { type: 'Pharma', medicine: 'Diclofenac, NSAIDs', cureTime: 'Symptom management' },
      { type: 'AYUSH', medicine: 'Rumalaya Forte, Ashwagandha, Turmeric paste application, gentle yoga', cureTime: 'Long-term management, reduces inflammation' },
    ],
  },
  {
    id: 'skin-allergies',
    name: 'Skin Allergies',
    description: 'An allergic reaction that manifests on the skin, often causing rashes, itching, and swelling.',
    treatments: [
      { type: 'Pharma', medicine: 'Antihistamines (Cetirizine), Corticosteroid creams', cureTime: 'Relief in hours to days' },
      { type: 'AYUSH', medicine: 'Neem paste, Aloe Vera gel, Turmeric', cureTime: 'Relief in 1-3 days, reduces irritation' },
    ],
  },
   {
    id: 'urinary-tract-infection',
    name: 'Urinary Tract Infection (UTI)',
    description: 'An infection in any part of your urinary system — your kidneys, ureters, bladder and urethra.',
    treatments: [
      { type: 'Pharma', medicine: 'Antibiotics (e.g., Azithromycin)', cureTime: '3-7 days with antibiotics' },
      { type: 'AYUSH', medicine: 'Cystone, Cranberry juice, increased water intake', cureTime: 'Supportive, can help prevent recurrence' },
    ],
  },
];
