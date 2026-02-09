import { MaterialConstant, WorkConstant, ScheduleItem } from './types';

// Multipliers based on CPWD / Assam PWD SOR 2024-25 Analysis of Rates (approximate)
// "Economical" maps closely to PWD General Specifications.
// Rates updated for 2024-25 Market Trends in Assam/North East India.

export const MATERIALS_DB: MaterialConstant[] = [
  { id: 'mat_cement', name: 'Cement (PPC/OPC 43 Grade)', unit: 'Bags', factor: 0.45, defaultRate: 460, category: 'Structure' },
  { id: 'mat_sand', name: 'Coarse Sand (Zone III)', unit: 'Cu. Ft.', factor: 2.1, defaultRate: 60, category: 'Structure' }, // ~2100 per cum
  { id: 'mat_agg', name: 'Stone Aggregate (20mm/10mm)', unit: 'Cu. Ft.', factor: 1.6, defaultRate: 85, category: 'Structure' }, // ~3000 per cum
  { id: 'mat_steel', name: 'Reinforcement Steel (Fe550 TMT)', unit: 'Kg', factor: 4.2, defaultRate: 78, category: 'Structure' },
  { id: 'mat_bricks', name: 'First Class Bricks / Blocks', unit: 'Nos', factor: 9.0, defaultRate: 14, category: 'Structure' },
  { id: 'mat_paint', name: 'Paint (Primer + Emulsion) & Putty', unit: 'Litres', factor: 0.22, defaultRate: 420, category: 'Finishing' },
  { id: 'mat_flooring', name: 'Vitrified Tiles / Marble', unit: 'Sq. Ft.', factor: 1.35, defaultRate: 140, category: 'Finishing' },
  { id: 'mat_windows', name: 'Windows (Alum./UPVC)', unit: 'Sq. Ft.', factor: 0.15, defaultRate: 650, category: 'Fittings' },
  { id: 'mat_doors', name: 'Doors (Flush/Panelled/WPC)', unit: 'Sq. Ft.', factor: 0.14, defaultRate: 750, category: 'Fittings' },
  { id: 'mat_plumbing', name: 'Plumbing & Sanitary Fittings', unit: 'LumpSum', factor: 1, defaultRate: 160, category: 'Fittings' }, // Rate per sqft of built-up
  { id: 'mat_electric', name: 'Electrical Fittings & Wiring', unit: 'LumpSum', factor: 1, defaultRate: 180, category: 'Fittings' }, // Rate per sqft of built-up
];

export const WORK_DB: WorkConstant[] = [
  { id: 'work_design', name: 'Arch. Design & Structural Dwgs', unit: 'Sq. Ft.', factor: 1, defaultRate: 30, category: 'Services' },
  { id: 'work_excavation', name: 'Earthwork in Excavation', unit: 'Cu. Ft.', factor: 3.5, defaultRate: 14, category: 'Labor' },
  { id: 'work_foundation', name: 'PCC & Footing Work', unit: 'Sq. Ft.', factor: 1, defaultRate: 210, category: 'Labor' },
  { id: 'work_rcc', name: 'RCC M25 Work (Cols/Beams/Slab)', unit: 'Sq. Ft.', factor: 1, defaultRate: 280, category: 'Labor' }, // Labor rate for shuttering + casting
  { id: 'work_brickwork', name: 'Brick Masonry Work', unit: 'Sq. Ft.', factor: 1, defaultRate: 190, category: 'Labor' },
  { id: 'work_plaster', name: 'Plastering (Int/Ext)', unit: 'Sq. Ft.', factor: 2.8, defaultRate: 32, category: 'Labor' },
  { id: 'work_flooring', name: 'Flooring Laying Labor', unit: 'Sq. Ft.', factor: 1, defaultRate: 55, category: 'Labor' },
  { id: 'work_elec_labor', name: 'Electrical Wiring Labor', unit: 'Points', factor: 0.8, defaultRate: 450, category: 'Labor' },
  { id: 'work_plum_labor', name: 'Plumbing Labor', unit: 'Bathrooms', factor: 0.0035, defaultRate: 18000, category: 'Labor' },
  { id: 'work_paint_labor', name: 'Painting & Putty Labor', unit: 'Sq. Ft.', factor: 2.8, defaultRate: 22, category: 'Labor' },
  { id: 'work_misc', name: 'Site Mobilization & Contingency', unit: 'LumpSum', factor: 1, defaultRate: 25000, isLumpSum: true, category: 'Misc' },
];

export const SCHEDULE_TEMPLATE: ScheduleItem[] = [
  { id: '1', task: 'Soil Test & Structural Design', startDay: 1, duration: 15 },
  { id: '2', task: 'Site Clearing & Excavation', startDay: 16, duration: 10 },
  { id: '3', task: 'Foundation (Footing/Plinth)', startDay: 26, duration: 20 },
  { id: '4', task: 'RCC Columns & Ground Floor Slab', startDay: 46, duration: 30 },
  { id: '5', task: 'First Floor RCC Work (if any)', startDay: 76, duration: 25 },
  { id: '6', task: 'Brick Masonry Walls', startDay: 101, duration: 30 },
  { id: '7', task: 'Electrical & Plumbing Conduit', startDay: 115, duration: 15 }, // Parallel with brick
  { id: '8', task: 'Plastering (Internal & External)', startDay: 131, duration: 25 },
  { id: '9', task: 'Flooring & Tiling', startDay: 156, duration: 20 },
  { id: '10', task: 'Door/Window Frames & Grills', startDay: 156, duration: 15 },
  { id: '11', task: 'Painting & Finishing', startDay: 176, duration: 20 },
  { id: '12', task: 'Electrical & Sanitary Fittings', startDay: 186, duration: 14 },
  { id: '13', task: 'Final Cleanup & Handover', startDay: 200, duration: 10 },
];

export const TIER_MULTIPLIERS = {
  Economical: 0.9,  // Closer to Basic PWD Rate
  Medium: 1.15,     // Premium PWD / CPWD Rate
  Luxurious: 1.6,   // High-end Private Specifications
};