import { type NextRequest, NextResponse } from "next/server"

const mockMedicines = [
  {
    id: 1,
    sku: "AMOX-500",
    name: "Amoxicillin 500mg",
    category: "Antibiotics",
    description: "Penicillin-type antibiotic",
    cost_price: 0.5,
    selling_price: 2.5,
    reorder_level: 25,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 2,
    sku: "PARA-500",
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    description: "Fever and pain reducer",
    cost_price: 0.2,
    selling_price: 1.0,
    reorder_level: 50,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 3,
    sku: "IBUPROFEN-400",
    name: "Ibuprofen 400mg",
    category: "Pain Relief",
    description: "Anti-inflammatory pain reliever",
    cost_price: 0.3,
    selling_price: 1.5,
    reorder_level: 30,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 4,
    sku: "ASPIRIN-500",
    name: "Aspirin 500mg",
    category: "Pain Relief",
    description: "Blood thinner and pain reliever",
    cost_price: 0.25,
    selling_price: 1.2,
    reorder_level: 40,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 5,
    sku: "CETIRIZINE-10",
    name: "Cetirizine 10mg",
    category: "Allergy",
    description: "Antihistamine for allergies",
    cost_price: 0.15,
    selling_price: 0.8,
    reorder_level: 35,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 6,
    sku: "LORATADINE-10",
    name: "Loratadine 10mg",
    category: "Allergy",
    description: "Non-drowsy antihistamine",
    cost_price: 0.2,
    selling_price: 1.0,
    reorder_level: 30,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 7,
    sku: "COUGH-DM",
    name: "Cough Syrup DM 10mg/5ml",
    category: "Cold & Cough",
    description: "Cough suppressant",
    cost_price: 0.3,
    selling_price: 1.5,
    reorder_level: 25,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 8,
    sku: "COLD-TAB",
    name: "Cold Relief Tablet",
    category: "Cold & Cough",
    description: "Multi-symptom cold relief",
    cost_price: 0.4,
    selling_price: 2.0,
    reorder_level: 30,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 9,
    sku: "VITAMIN-C",
    name: "Vitamin C 500mg",
    category: "Vitamins",
    description: "Immune system support",
    cost_price: 0.1,
    selling_price: 0.6,
    reorder_level: 50,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 10,
    sku: "VITAMIN-D",
    name: "Vitamin D 1000IU",
    category: "Vitamins",
    description: "Bone health supplement",
    cost_price: 0.12,
    selling_price: 0.7,
    reorder_level: 45,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 11,
    sku: "MULTIVIT-TAB",
    name: "Multivitamin Tablet",
    category: "Vitamins",
    description: "Daily multivitamin",
    cost_price: 0.2,
    selling_price: 1.2,
    reorder_level: 40,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 12,
    sku: "OMEGA-3",
    name: "Omega-3 Fish Oil 1000mg",
    category: "Supplements",
    description: "Heart health supplement",
    cost_price: 0.3,
    selling_price: 1.8,
    reorder_level: 25,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 13,
    sku: "CALCIUM-500",
    name: "Calcium Carbonate 500mg",
    category: "Supplements",
    description: "Bone strength supplement",
    cost_price: 0.15,
    selling_price: 0.9,
    reorder_level: 35,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 14,
    sku: "ANTACID-TAB",
    name: "Antacid Tablet",
    category: "Digestive",
    description: "Heartburn relief",
    cost_price: 0.1,
    selling_price: 0.7,
    reorder_level: 30,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 15,
    sku: "PROBIOTICS",
    name: "Probiotic Capsule",
    category: "Digestive",
    description: "Gut health support",
    cost_price: 0.4,
    selling_price: 2.2,
    reorder_level: 20,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 16,
    sku: "METFORMIN",
    name: "Metformin 500mg",
    category: "Diabetes",
    description: "Type 2 diabetes management",
    cost_price: 0.15,
    selling_price: 1.0,
    reorder_level: 30,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 17,
    sku: "LISINOPRIL",
    name: "Lisinopril 10mg",
    category: "Hypertension",
    description: "Blood pressure medication",
    cost_price: 0.2,
    selling_price: 1.3,
    reorder_level: 25,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 18,
    sku: "SIMVASTATIN",
    name: "Simvastatin 20mg",
    category: "Cholesterol",
    description: "Cholesterol management",
    cost_price: 0.3,
    selling_price: 1.8,
    reorder_level: 25,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 19,
    sku: "OMEPRAZOLE",
    name: "Omeprazole 20mg",
    category: "Digestive",
    description: "Acid reflux treatment",
    cost_price: 0.25,
    selling_price: 1.5,
    reorder_level: 28,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 20,
    sku: "AMLODIPINE",
    name: "Amlodipine 5mg",
    category: "Hypertension",
    description: "Calcium channel blocker",
    cost_price: 0.22,
    selling_price: 1.4,
    reorder_level: 26,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 21,
    sku: "AZITHROMYCIN",
    name: "Azithromycin 250mg",
    category: "Antibiotics",
    description: "Macrolide antibiotic",
    cost_price: 0.6,
    selling_price: 3.0,
    reorder_level: 20,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 22,
    sku: "FLUCONAZOLE",
    name: "Fluconazole 150mg",
    category: "Antifungal",
    description: "Fungal infection treatment",
    cost_price: 0.5,
    selling_price: 2.8,
    reorder_level: 22,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 23,
    sku: "DOXYCYCLINE",
    name: "Doxycycline 100mg",
    category: "Antibiotics",
    description: "Broad-spectrum antibiotic",
    cost_price: 0.4,
    selling_price: 2.2,
    reorder_level: 24,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 24,
    sku: "IRON-SUPP",
    name: "Iron Supplement 325mg",
    category: "Supplements",
    description: "Anemia treatment",
    cost_price: 0.15,
    selling_price: 0.9,
    reorder_level: 35,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 25,
    sku: "FOLIC-ACID",
    name: "Folic Acid 5mg",
    category: "Vitamins",
    description: "Prenatal vitamin support",
    cost_price: 0.08,
    selling_price: 0.5,
    reorder_level: 40,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 26,
    sku: "MAGNESIUM",
    name: "Magnesium 400mg",
    category: "Supplements",
    description: "Muscle relaxation support",
    cost_price: 0.2,
    selling_price: 1.1,
    reorder_level: 30,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
  {
    id: 27,
    sku: "ZINC-LOZENGE",
    name: "Zinc Lozenge 15mg",
    category: "Supplements",
    description: "Immune system booster",
    cost_price: 0.12,
    selling_price: 0.8,
    reorder_level: 35,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
  },
]

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get("search")?.toLowerCase()

    let medicines = mockMedicines

    if (search) {
      medicines = medicines.filter(
        (m) =>
          m.name.toLowerCase().includes(search) ||
          m.sku.toLowerCase().includes(search) ||
          m.category.toLowerCase().includes(search),
      )
    }

    return NextResponse.json(medicines)
  } catch (error) {
    console.error("Error fetching medicines:", error)
    return NextResponse.json({ error: "Failed to fetch medicines" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.sku || !body.name || !body.selling_price) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (mockMedicines.some((m) => m.sku === body.sku)) {
      return NextResponse.json({ error: "SKU already exists" }, { status: 409 })
    }

    const newMedicine = {
      id: Math.max(...mockMedicines.map((m) => m.id), 0) + 1,
      sku: body.sku,
      name: body.name,
      category: body.category || "Other",
      description: body.description || "",
      cost_price: body.cost_price || 0,
      selling_price: body.selling_price,
      reorder_level: body.reorder_level || 10,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    mockMedicines.push(newMedicine)
    return NextResponse.json(newMedicine, { status: 201 })
  } catch (error) {
    console.error("Error creating medicine:", error)
    return NextResponse.json({ error: "Failed to create medicine" }, { status: 500 })
  }
}
