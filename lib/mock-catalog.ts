export interface CatalogMedicine {
  id: number
  sku: string
  name: string
  category: string
  description: string
  cost_price: number
  selling_price: number
  reorder_level: number
}

export const medicineCatalog: CatalogMedicine[] = [
  { id: 1, sku: "AMOX-500", name: "Amoxicillin 500mg", category: "Antibiotics", description: "Penicillin-type antibiotic", cost_price: 0.5, selling_price: 2.5, reorder_level: 25 },
  { id: 2, sku: "PARA-500", name: "Paracetamol 500mg", category: "Pain Relief", description: "Fever and pain reducer", cost_price: 0.2, selling_price: 1.0, reorder_level: 50 },
  { id: 3, sku: "IBUPROFEN-400", name: "Ibuprofen 400mg", category: "Pain Relief", description: "Anti-inflammatory pain reliever", cost_price: 0.3, selling_price: 1.5, reorder_level: 30 },
  { id: 4, sku: "ASPIRIN-500", name: "Aspirin 500mg", category: "Pain Relief", description: "Blood thinner and pain reliever", cost_price: 0.25, selling_price: 1.2, reorder_level: 40 },
  { id: 5, sku: "CETIRIZINE-10", name: "Cetirizine 10mg", category: "Allergy", description: "Antihistamine for allergies", cost_price: 0.15, selling_price: 0.8, reorder_level: 35 },
  { id: 6, sku: "LORATADINE-10", name: "Loratadine 10mg", category: "Allergy", description: "Non-drowsy antihistamine", cost_price: 0.2, selling_price: 1.0, reorder_level: 30 },
  { id: 7, sku: "COUGH-DM", name: "Cough Syrup DM 10mg/5ml", category: "Cold & Cough", description: "Cough suppressant", cost_price: 0.3, selling_price: 1.5, reorder_level: 25 },
  { id: 8, sku: "COLD-TAB", name: "Cold Relief Tablet", category: "Cold & Cough", description: "Multi-symptom cold relief", cost_price: 0.4, selling_price: 2.0, reorder_level: 30 },
  { id: 9, sku: "VITAMIN-C", name: "Vitamin C 500mg", category: "Vitamins", description: "Immune system support", cost_price: 0.1, selling_price: 0.6, reorder_level: 50 },
  { id: 10, sku: "VITAMIN-D", name: "Vitamin D 1000IU", category: "Vitamins", description: "Bone health supplement", cost_price: 0.12, selling_price: 0.7, reorder_level: 45 },
  { id: 11, sku: "MULTIVIT-TAB", name: "Multivitamin Tablet", category: "Vitamins", description: "Daily multivitamin", cost_price: 0.2, selling_price: 1.2, reorder_level: 40 },
  { id: 12, sku: "OMEGA-3", name: "Omega-3 Fish Oil 1000mg", category: "Supplements", description: "Heart health supplement", cost_price: 0.3, selling_price: 1.8, reorder_level: 25 },
  { id: 13, sku: "CALCIUM-500", name: "Calcium Carbonate 500mg", category: "Supplements", description: "Bone strength supplement", cost_price: 0.15, selling_price: 0.9, reorder_level: 35 },
  { id: 14, sku: "ANTACID-TAB", name: "Antacid Tablet", category: "Digestive", description: "Heartburn relief", cost_price: 0.1, selling_price: 0.7, reorder_level: 30 },
  { id: 15, sku: "PROBIOTICS", name: "Probiotic Capsule", category: "Digestive", description: "Gut health support", cost_price: 0.4, selling_price: 2.2, reorder_level: 20 },
  { id: 16, sku: "METFORMIN", name: "Metformin 500mg", category: "Diabetes", description: "Type 2 diabetes management", cost_price: 0.15, selling_price: 1.0, reorder_level: 30 },
  { id: 17, sku: "LISINOPRIL", name: "Lisinopril 10mg", category: "Hypertension", description: "Blood pressure medication", cost_price: 0.2, selling_price: 1.3, reorder_level: 25 },
  { id: 18, sku: "SIMVASTATIN", name: "Simvastatin 20mg", category: "Cholesterol", description: "Cholesterol management", cost_price: 0.3, selling_price: 1.8, reorder_level: 25 },
  { id: 19, sku: "OMEPRAZOLE", name: "Omeprazole 20mg", category: "Digestive", description: "Acid reflux treatment", cost_price: 0.25, selling_price: 1.5, reorder_level: 28 },
  { id: 20, sku: "AMLODIPINE", name: "Amlodipine 5mg", category: "Hypertension", description: "Calcium channel blocker", cost_price: 0.22, selling_price: 1.4, reorder_level: 26 },
  { id: 21, sku: "AZITHROMYCIN", name: "Azithromycin 250mg", category: "Antibiotics", description: "Macrolide antibiotic", cost_price: 0.6, selling_price: 3.0, reorder_level: 20 },
  { id: 22, sku: "FLUCONAZOLE", name: "Fluconazole 150mg", category: "Antifungal", description: "Fungal infection treatment", cost_price: 0.5, selling_price: 2.8, reorder_level: 22 },
  { id: 23, sku: "DOXYCYCLINE", name: "Doxycycline 100mg", category: "Antibiotics", description: "Broad-spectrum antibiotic", cost_price: 0.4, selling_price: 2.2, reorder_level: 24 },
  { id: 24, sku: "IRON-SUPP", name: "Iron Supplement 325mg", category: "Supplements", description: "Anemia treatment", cost_price: 0.15, selling_price: 0.9, reorder_level: 35 },
  { id: 25, sku: "FOLIC-ACID", name: "Folic Acid 5mg", category: "Vitamins", description: "Prenatal vitamin support", cost_price: 0.08, selling_price: 0.5, reorder_level: 40 },
  { id: 26, sku: "MAGNESIUM", name: "Magnesium 400mg", category: "Supplements", description: "Muscle relaxation support", cost_price: 0.2, selling_price: 1.1, reorder_level: 30 },
  { id: 27, sku: "ZINC-LOZENGE", name: "Zinc Lozenge 15mg", category: "Supplements", description: "Immune system booster", cost_price: 0.12, selling_price: 0.8, reorder_level: 35 },
]

export interface CatalogBatch {
  id: number
  medicine_id: number
  batch_number: string
  quantity_in_stock: number
  expiry_date: string
  date_received: string
  supplier_name: string
  created_at: string
}

const isoDaysFromNow = (days: number) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().split("T")[0]
}

const stockCycle = [120, 250, 75, 60, 180, 95, 65, 110, 300, 150, 90, 70]
const suppliers = ["PharmaCorp Supplies", "Health Distributors Ltd", "GlobalMed Suppliers"]

export function createInitialBatches(): CatalogBatch[] {
  return medicineCatalog.map((medicine) => {
    // A couple of batches are deliberately near expiry so alert views have data
    const daysToExpiry = medicine.id === 1 ? 18 : medicine.id === 2 ? 9 : 60 + ((medicine.id * 53) % 600)
    return {
      id: medicine.id,
      medicine_id: medicine.id,
      batch_number: `BATCH-2025-${String(medicine.id).padStart(3, "0")}`,
      quantity_in_stock: stockCycle[medicine.id % stockCycle.length],
      expiry_date: isoDaysFromNow(daysToExpiry),
      date_received: isoDaysFromNow(-(20 + medicine.id)),
      supplier_name: suppliers[medicine.id % suppliers.length],
      created_at: new Date().toISOString(),
    }
  })
}
