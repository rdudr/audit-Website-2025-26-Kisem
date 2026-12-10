// The questions on foxauditiitgn.com/apply. The order of KEYS here is the order of the columns
// in the response sheet (see src/apply/apps-script.gs, which must list the same keys).
// To add or change a question, edit it here and in COLUMNS of apps-script.gs.

export type Field = {
  key: string;
  label: string;
  hint?: string;
  type: 'text' | 'email' | 'tel' | 'number' | 'url' | 'textarea' | 'select' | 'checks';
  required?: boolean;
  options?: string[];
  placeholder?: string;
  pattern?: string;
  max?: number;
  half?: boolean;
};

export type Section = { title: string; note: string; fields: Field[] };

const BILL = ['Under ₹10 lakh', '₹10–50 lakh', '₹50 lakh – ₹1 crore', '₹1–5 crore', 'Over ₹5 crore', 'Not sure'];

export const SECTIONS: Section[] = [
  {
    title: 'Your company and plant',
    note: 'Where the plant is and what it makes, so we can send the right team.',
    fields: [
      { key: 'company', label: 'Company name', type: 'text', required: true, max: 160 },
      { key: 'address', label: 'Plant address', type: 'textarea', required: true, max: 400, placeholder: 'Street, area, GIDC / estate' },
      { key: 'district', label: 'District', type: 'text', required: true, max: 80, half: true },
      { key: 'state', label: 'State', type: 'select', required: true, half: true, options: ['Gujarat', 'Rajasthan', 'Dadra and Nagar Haveli and Daman and Diu', 'Other'] },
      { key: 'pincode', label: 'PIN code', type: 'text', required: true, pattern: '[1-9][0-9]{5}', max: 6, half: true, placeholder: '6 digits' },
      { key: 'mapLink', label: 'Google Maps link of the plant', hint: 'Optional, helps us find the gate', type: 'url', max: 400, half: true },
      { key: 'sector', label: 'Sector', type: 'select', required: true, half: true, options: ['Ceramics and tiles', 'Textiles and dyeing', 'Chemicals and dyes', 'Pharmaceuticals', 'Food processing', 'Cold storage', 'Seafood processing', 'Dairy', 'Engineering, forging and foundry', 'Plastics and packaging', 'Paper', 'Steel re-rolling', 'Other'] },
      { key: 'products', label: 'Main products', type: 'text', required: true, max: 200, half: true },
      { key: 'udyam', label: 'Udyam (MSME) registration number', hint: 'If the plant has one', type: 'text', max: 24, pattern: '[Uu][Dd][Yy][Aa][Mm]-?[A-Za-z]{2}-?[0-9]{2}-?[0-9]{7}', placeholder: 'UDYAM-GJ-01-0000000', half: true },
      { key: 'shifts', label: 'Working hours', type: 'select', required: true, half: true, options: ['1 shift', '2 shifts', '3 shifts / 24 hours', 'Seasonal'] },
    ],
  },
  {
    title: 'Energy use',
    note: 'Rough figures are fine. They tell us how large the plant is and where the savings may be.',
    fields: [
      { key: 'discom', label: 'Electricity supplier', type: 'select', required: true, half: true, options: ['UGVCL', 'MGVCL', 'DGVCL', 'PGVCL', 'Torrent Power', 'Jaipur / Ajmer / Jodhpur Discom (Rajasthan)', 'DNH and DD Power', 'Other'] },
      { key: 'contractDemand', label: 'Contract demand (kVA)', hint: 'Printed on the electricity bill', type: 'number', required: true, max: 8, half: true },
      { key: 'elecBill', label: 'Yearly electricity bill', type: 'select', required: true, half: true, options: BILL },
      { key: 'fuelBill', label: 'Yearly fuel bill', type: 'select', required: true, half: true, options: ['No fuel used', ...BILL] },
      { key: 'fuels', label: 'Fuels used', type: 'checks', options: ['Coal or lignite', 'Natural gas / PNG', 'LPG', 'Diesel (HSD)', 'Furnace oil', 'Biomass or briquettes', 'None'] },
      { key: 'equipment', label: 'Main energy users in the plant', type: 'checks', options: ['Motors and drives', 'Compressed air', 'Boiler and steam', 'Thermic fluid heater', 'Furnace or kiln', 'Dryers', 'Chillers or cold rooms', 'Pumps', 'Rooftop solar', 'DG set'] },
      { key: 'pastAudit', label: 'Energy audit done before?', type: 'select', required: true, half: true, options: ['No', 'Yes, in the last 3 years', 'Yes, more than 3 years ago'] },
      { key: 'help', label: 'Anything you would like us to look at?', hint: 'Optional', type: 'textarea', max: 800, placeholder: 'For example: high bills, low power factor, boiler fuel use' },
    ],
  },
  {
    title: 'Contact person',
    note: 'The person our team will call to plan the visit.',
    fields: [
      { key: 'name', label: 'Full name', type: 'text', required: true, max: 100, half: true },
      { key: 'role', label: 'Designation', type: 'text', required: true, max: 100, half: true, placeholder: 'Owner, plant head, maintenance…' },
      { key: 'phone', label: 'Mobile number', type: 'tel', required: true, max: 16, half: true, placeholder: '10-digit mobile' },
      { key: 'email', label: 'E-mail', type: 'email', required: true, max: 120, half: true },
      { key: 'heardFrom', label: 'How did you hear about KISEM?', type: 'select', half: true, options: ['Industry association', 'Kotak Mahindra Bank', 'GEDA', 'Workshop or event', 'Another plant', 'Website or social media', 'Other'] },
    ],
  },
];

export const KEYS = SECTIONS.flatMap(s => s.fields.map(f => f.key));
