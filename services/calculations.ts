import { MATERIALS_DB, WORK_DB } from '../constants';
import { CalculatedItem, MaterialConstant, WorkConstant } from '../types';

export const calculateMaterialCosts = (
  area: number,
  customRates: Record<string, number>
): { items: CalculatedItem[]; total: number } => {
  let total = 0;
  const items: CalculatedItem[] = MATERIALS_DB.map((mat) => {
    let quantity = 0;
    
    // Specific logic for lump sum items based on area vs direct area multipliers
    if (mat.unit === 'LumpSum') {
        quantity = area * mat.factor; // For estimation, we treat factor as qty/sqft unless strictly lump sum
    } else {
        quantity = area * mat.factor;
    }

    const rate = customRates[mat.id] !== undefined ? customRates[mat.id] : mat.defaultRate;
    const amount = quantity * rate;
    total += amount;

    return {
      id: mat.id,
      name: mat.name,
      unit: mat.unit,
      quantity,
      rate,
      amount,
      percentage: 0, // Calculated later
    };
  });

  // Update percentages
  items.forEach(item => {
    item.percentage = total > 0 ? (item.amount / total) * 100 : 0;
  });

  return { items, total };
};

export const calculateLaborCosts = (
  area: number,
  customRates: Record<string, number>
): { items: CalculatedItem[]; total: number } => {
  let total = 0;
  const items: CalculatedItem[] = WORK_DB.map((work) => {
    let quantity = 0;
    
    if (work.isLumpSum) {
      quantity = 1;
    } else {
      quantity = area * work.factor;
    }

    const rate = customRates[work.id] !== undefined ? customRates[work.id] : work.defaultRate;
    const amount = quantity * rate;
    total += amount;

    return {
      id: work.id,
      name: work.name,
      unit: work.unit,
      quantity,
      rate,
      amount,
      percentage: 0,
    };
  });

   // Update percentages
   items.forEach(item => {
    item.percentage = total > 0 ? (item.amount / total) * 100 : 0;
  });

  return { items, total };
};
