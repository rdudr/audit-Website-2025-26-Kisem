// Fixed page content: scope, instruments, team and partners.

// "Apply for an audit" goes to the site's own form page (src/apply), which writes to the KISEM
// response sheet through a Google Apps Script web app. APPLY_ENDPOINT is that web app's /exec URL;
// it must also be in connect-src of the site policy (fox-console deploy/site-csp.mjs).
export const APPLY_URL = '/apply';
export const APPLY_ENDPOINT = 'https://script.google.com/macros/s/AKfycby39g-OqV6WB--GyOAfA0PJFUC70cdBsvK5g_s1J7NH572c84wk3fpQcyvexSUlvKiu7Q/exec';
// Awareness sessions held under the programme (not in the master sheet).
export const WORKSHOPS_CONDUCTED = 45;
export const CONTACT = {
  address: 'IIT Gandhinagar, Palaj, Gandhinagar, Gujarat 382055',
  mapUrl: 'https://maps.google.com/?q=IIT+Gandhinagar+Palaj+Gandhinagar+Gujarat+382055',
  email: 'iea@iitgn.ac.in',
  phones: [
    { phone: '+91 90337 98820', tel: '+919033798820' },
    { phone: '+91 96101 29501', tel: '+919610129501' },
  ],
};

const SCOPE_ICONS = [
  'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.3 2 1.5 3 2.5 3.3z',
  'M12 2v20M17 5l-5 5-5-5M17 19l-5-5-5 5M2 12h20M5 7l5 5-5 5M19 7l-5 5 5 5',
  'M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2',
  'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',
  'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.5 5.7 12 3c-.5 2.7-2 5-4 6.5S5 13 5 15a7 7 0 0 0 7 7z',
  'M4 4h16v6H4zM6 14h12v6H6zM10 10v4M14 10v4',
  'M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 3v3M12 12v9M3 12h3M18 12h3',
  'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z',
  'M22 12h-4l-3 9L9 3l-3 9H2',
  'M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  'M17.7 7.7A2.5 2.5 0 1 1 19.5 12H2M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2',
  'M2 9h20M2 15h20M6 9v6M18 9v6',
  'M11 5L6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14',
  'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
  'M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6M12 2v2M12 14v8M5 21h14M19 4l-2.5 2.5M5 4l2.5 2.5',
  'M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5',
];

// The scope areas in five families, each with its own colour, so the list reads by kind of system.
export const SCOPE_FAMILIES = {
  elec: { label: 'Electrical', from: '#FBBF24', to: '#D97706', tint: '#FEF6E4', ink: '#92400E' },
  heat: { label: 'Heat and combustion', from: '#FB923C', to: '#DC2626', tint: '#FEEEE8', ink: '#9A3412' },
  air: { label: 'Cooling and air', from: '#2DD4BF', to: '#0F766E', tint: '#E6F7F4', ink: '#115E59' },
  flow: { label: 'Water and flow', from: '#38BDF8', to: '#1D4ED8', tint: '#E8F3FD', ink: '#1E40AF' },
  green: { label: 'Clean energy and carbon', from: '#4ADE80', to: '#15803D', tint: '#E8F7EE', ink: '#166534' },
} as const;
export type ScopeFamily = keyof typeof SCOPE_FAMILIES;
// In SCOPE order: electrical, thermal, refrigeration, compressed air, solar, pumping, process heat, HVAC,
// lighting, power quality, thermal imaging, flue gas, flow, acoustic, GHG, drives, waste heat.
const SCOPE_FAMILY: ScopeFamily[] = ['elec', 'heat', 'air', 'air', 'green', 'flow', 'heat', 'air', 'elec', 'elec', 'heat', 'heat', 'flow', 'air', 'green', 'elec', 'heat'];

export const SCOPE = ([
  ['Electrical systems', 'Transformers, motors, power factor, DG sets'], ['Thermal systems', 'Boilers, thermic fluid heaters, furnaces'], ['Refrigeration', 'Ammonia and freon systems, chillers, cold storage'],
  ['Compressed air', 'Compressors, leakage, pressure optimisation'], ['Solar PV', 'Generation, performance ratio, shading'], ['Pumping systems', 'Pump efficiency, piping losses, flow'],
  ['Process heat', 'Steam systems, insulation, heat exchangers'], ['HVAC and ventilation', 'AHUs, cooling towers, fans'], ['Lighting', 'LED retrofit, daylight, controls'],
  ['Power quality', 'Harmonics, power factor, voltage stability'], ['Thermal imaging', 'Hot spots, insulation gaps, electrical faults'], ['Flue gas analysis', 'Combustion efficiency, excess air, stack losses'],
  ['Flow measurement', 'Air, water, steam and fuel flow'], ['Acoustic imaging', 'Compressed air leaks, ultrasonic detection'], ['GHG accounting', 'Scope 1, 2 and 3 emissions inventory'],
  ['Variable speed drives', 'Drive opportunities, motor sizing, load profiles'], ['Waste heat recovery', 'Heat exchangers, ORC, economisers'],
] as const).map(([name, what], i) => ({ n: String(i + 1).padStart(2, '0'), name, what, d: SCOPE_ICONS[i], fam: SCOPE_FAMILY[i] }));

export const INSTRUMENTS = [
  { d: 'M2 12h4l3-8 4 16 3-8h6', img: '/instruments/Power Quality Study.png', webp: '/instruments/webp/Power Quality Study.webp', alt: 'Power quality analysers: Hioki, Krykard ALM and other Class A loggers', name: 'Power quality analyser', models: 'Hioki PQ3198 · Krykard ALM-45/36/31/20', what: 'Class A to IEC 61000-4-30. Harmonics, transients, dips and swells, inrush current and flicker.' },
  { d: 'M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z', img: '/instruments/Thermal Imager.png', webp: '/instruments/webp/Thermal Imager.webp', alt: 'Thermal imaging cameras: Testo, Fluke, Sonel, Metravi and Raytek', name: 'Thermal imaging camera', models: 'Testo T-883/T-872 · Fluke TC01A · Sonel KT-510 · Metravi Ti 20 · Raytek', what: '320 × 240 infrared, −30 °C to 650 °C, for panels, insulation and mechanical systems. Pyrometer for molten metal up to 2000 °C.' },
  { d: 'M8 21h8M12 21v-4M7 4h10l-1 9a4 4 0 0 1-8 0zM9 8h6', img: '/instruments/Flue Gas Analysis.png', webp: '/instruments/webp/Flue Gas Analysis.webp', alt: 'Kane flue gas analysers with high-temperature probe', name: 'Flue gas analyser', models: 'Kane K988 with 1250 °C probe · K958', what: 'O₂, CO, CO₂, NO, NO₂, SO₂, H₂S and hydrocarbons together, for combustion efficiency.' },
  { d: 'M11 5L6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14', img: '/instruments/Acoustic Leakage Detection.png', webp: '/instruments/webp/Acoustic Leakage Detection.webp', alt: 'Acoustic leak detector and compressed air flow meters', name: 'Acoustic leak and flow detection', models: 'Testo LD Pro · VP Flow PN16 · Lutron GS-5800 · Extech RD300', what: 'Finds compressed air and refrigerant leaks by ultrasound, and measures air flow, pressure and temperature on the network.' },
  { d: 'M3 10h18l-2 10H5zM12 10v10M4 15h16M12 2v3M5 5l1.5 1.5M19 5l-1.5 1.5', img: '/instruments/Detailed Solar PV Analysis.png', webp: '/instruments/webp/Detailed Solar PV Analysis.webp', alt: 'Solar DC power analyser, irradiance meter and temperature logger', name: 'Solar PV analysis', models: 'Solar DC power analyser · irradiance meter · temperature and humidity logger', what: 'Module and inverter efficiency, performance ratio, and the losses from heat, shading, soiling and cabling.' },
  { d: 'M2 9h20M2 15h20M7 9v6M17 9v6M10 12h4', img: '/instruments/Fluid Flow Measurment.png', webp: '/instruments/webp/Fluid Flow Measurment.webp', alt: 'Endress+Hauser clamp-on ultrasonic flow meter', name: 'Ultrasonic flow meter', models: 'Endress+Hauser', what: 'Clamp-on transit-time flow measurement, without cutting the pipe or stopping the process.' },
];

type Person = { role: string; name: string; title: string; email: string; photo: string };
const p = (role: string, name: string, title: string, email: string, photo: string): Person => ({ role, name, title, email, photo: '/team/' + photo });

export const TEAMS: { label: string; people: Person[] }[] = [
  { label: 'Associated faculty', people: [
    p('Project coordinator', 'Dr. Naran Pindoriya', 'Project Coordinator, IITGN-KISEM', 'naran@iitgn.ac.in', 'naran-pindoriya.jpg'),
    p('Faculty', 'Dr. Chinmay Ghoroi', 'B. S. Gelot Chair Professor', 'chinmayg@iitgn.ac.in', 'chinmay-ghoroi.jpg'),
    p('Faculty', 'Mr. S. Rajendran', 'Associate Teaching Professor', 'rajendran@iitgn.ac.in', 's-rajendran.jpg'),
    p('Faculty', 'Dr. Atul Bhargav', 'Professor', 'atul.bhargav@iitgn.ac.in', 'atul-bhargav.jpg'),
  ] },
  { label: 'Field and audit team', people: [
    p('Lead energy auditor', 'Mr. Rahul Patel', 'Project Manager-II', 'rahuljayantibhai.p@iitgn.ac.in', 'rahul-patel.jpg'),
    p('Energy manager', 'Mr. Abhay Singh Maurya', 'Project Fellow', 'abhay.maurya@iitgn.ac.in', 'abhay-maurya.jpg'),
    p('Electrical expert', 'Mr. Md Faizan', 'Project Fellow', 'md.faizan@iitgn.ac.in', 'md-faizan.jpg'),
    p('Thermal expert', 'Mr. Sagar Loriya', 'Project Assistant-III', 'loriyasagar.b@iitgn.ac.in', 'sagar-loriya.jpg'),
    p('Solar expert', 'Mr. Dhruvit Patel', 'Project Assistant-I', 'dhruvit.patel@iitgn.ac.in', 'dhruvit-patel.jpg'),
    p('AI automation', 'Mr. Rishabh Dangi', 'Project Assistant-I', 'rishabh.dangi@iitgn.ac.in', 'rishabh-dangi.jpg'),
  ] },
];

export const PARTNERS = [
  { name: 'Kotak Mahindra Bank', role: 'CSR funder', logo: '/kotak-csr.jpg' },
  { name: 'IIT Madras / IEAC', role: 'Knowledge partner', logo: '/kotak_iit_madras_save_energy_mission_logo.jpg' },
  { name: 'GEDA', role: 'Gujarat state partner', logo: '/geda logo.jpg' },
  { name: 'WRI India', role: 'Research partner', logo: '/WRI-India-Logo.png' },
  { name: 'Ministry of MSME', role: 'Programme alignment', logo: '' },
];

// "How we measure" photo collage: the team's own photos from KISEM audits, in public/field/
// (a .jpg and a .webp for each slug). Order matters: slots 1 and 6 are tall, 2 and 7 are wide.
export const FIELD_PHOTOS = [
  { slug: 'power-quality', title: "Power quality logging", what: "Class A analyser on the incomer, read live on site" },
  { slug: 'transformer-yard', title: "Transformers and incomers", what: "Loading, losses and power quality at the supply" },
  { slug: 'mcc-panel', title: "Motor control centre", what: "Clamp-on readings on each big feeder" },
  { slug: 'thermal-imaging', title: "Thermal imaging", what: "Heat gain and hot spots, seen in infrared" },
  { slug: 'pipe-sensors', title: "Pipe flow and temperature", what: "Sensors clamped on a live line" },
  { slug: 'flow-meter', title: "Ultrasonic flow meter", what: "Clamp-on flow, no pipe cut or shutdown" },
  { slug: 'rooftop-check', title: "Rooftop solar", what: "Irradiance and module checks on the roof" },
  { slug: 'pump-house', title: "Pump house", what: "Flow, head and power measured together" },
];
