// data-resource-concerns.js
// Official Taxonomy Source: USDA-NRCS National Resource Concern List and Planning Criteria (May 2026)

const RESOURCE_CONCERNS = {
  policySource: "USDA-NRCS National Resource Concern List and Planning Criteria (May 2026)",
  // Tier 1: Primary Resource Concerns — Animal Category (Grouped by Upper-Tier Concern)
  primary: {
    "ALL": {
      label: "All 20 National Biology & Co-Lead Practices",
      objective: "Show all 20 ESD-WBio and ESD-AqEco primary and co-lead standards (Notice 181).",
      codes: [
        "390", "391", "395", "396", "397", "398", "399", "400",
        "420", "422", "578", "614", "643", "645", "646", "647",
        "649", "657", "658", "659"
      ]
    },
    "TERRESTRIAL_WILDLIFE": {
      label: "Terrestrial Habitat for Wildlife and Invertebrates",
      category: "Animal Category",
      upperTier: "Terrestrial Habitat Concern",
      objective: "Improve quantity and quality of habitat to meet requirements of identified terrestrial wildlife or invertebrate species.",
      criteria: "WHEG: Overall WHEG score of 0.5 or more, or 50% of maximum score; OR specialist (e.g., biologist) / planner documentation that prescribed practices will adequately address specific wildlife resource concerns.",
      codes: ["390", "391", "420", "422", "614", "643", "645", "646", "647", "649", "657", "658", "659"]
    },
    "AQUATIC_ORGANISMS": {
      label: "Aquatic Habitat for Fish and Other Organisms",
      category: "Animal Category",
      upperTier: "Aquatic Habitat Concerns",
      objective: "Provide water that is sufficient in quality and extent to meet identified species or guild habitat requirements, remove barriers to enable aquatic species movement, and improve associated riparian habitat to meet identified species or guild habitat requirements.",
      criteria: "SVAP2: Fish habitat complexity, Aquatic Invertebrate habitat, and Barriers to aquatic species movement element is 7 or more, > 8 aquatic habitat features (AHF), unimpeded aquatic organism passage, and water sufficient in quality and extent (or specialist/planner documentation).",
      codes: ["390", "391", "395", "396", "397", "398", "399", "400", "422", "578", "643", "646", "649", "657", "658", "659"]
    },
    "ELEVATED_WATER_TEMP": {
      label: "Elevated Water Temperature",
      category: "Animal Category",
      upperTier: "Aquatic Habitat Concerns",
      isSubset: true,
      objective: "Lower stream water temperature or prevent additional water temperature increases in downstream receiving waters.",
      criteria: "SVAP2 (Streambanks): Riparian Area Quality and Canopy Cover element is 6 or more AND Riparian Area Quantity element is 5 or more.",
      codes: ["390", "391", "395", "399", "643", "646", "657", "659"]
    }
  },

  // Tier 2: Secondary Resource Concerns — Official May 2026 Concerns Across Categories
  secondary: {
    "TERRESTRIAL_WILDLIFE": {
      label: "Terrestrial Habitat for Wildlife and Invertebrates",
      category: "Animal Category — Terrestrial Habitat Concern",
      codes: ["390", "391", "420", "422", "614", "643", "645", "646", "647", "649", "657", "658", "659"]
    },
    "AQUATIC_ORGANISMS": {
      label: "Aquatic Habitat for Fish and Other Organisms",
      category: "Animal Category — Aquatic Habitat Concerns",
      codes: ["390", "391", "395", "396", "397", "398", "399", "400", "422", "578", "643", "646", "649", "657", "658", "659"]
    },
    "ELEVATED_WATER_TEMP": {
      label: "Elevated Water Temperature",
      category: "Animal Category — Aquatic Habitat Concerns",
      codes: ["390", "391", "395", "399", "643", "646", "657", "659"]
    },
    "PLANT_STRUCTURE": {
      label: "Plant Structure and Composition",
      category: "Plant Category — Plant Health Concerns",
      codes: ["390", "391", "420", "422", "643", "645", "647", "657", "658", "659"]
    },
    "PLANT_PEST": {
      label: "Plant Pest Pressure",
      category: "Plant Category — Plant Health Concerns",
      codes: ["390", "420", "422", "643", "645", "646", "647", "657", "658", "659"]
    },
    "PLANT_PRODUCTIVITY": {
      label: "Plant Productivity and Health",
      category: "Plant Category — Plant Health Concerns",
      codes: ["390", "391", "420", "643", "647"]
    },
    "SEDIMENT_SW": {
      label: "Sediment Transported to Surface Water",
      category: "Water Category — Water Quality Concerns",
      codes: ["390", "391", "395", "396", "422", "578", "614", "643", "657", "658", "659"]
    },
    "NUTRIENTS_SW": {
      label: "Nutrients Transported to Surface Water",
      category: "Water Category — Water Quality Concerns",
      codes: ["390", "391", "395", "396", "422", "578", "614", "657", "658", "659"]
    },
    "PESTICIDES_SW": {
      label: "Pesticides Transported to Surface Water",
      category: "Water Category — Water Quality Concerns",
      codes: ["390", "422"]
    },
    "PONDING_FLOODING": {
      label: "Ponding and Flooding",
      category: "Water Category — Water Quantity Concerns",
      codes: ["643", "646", "657", "658", "659"]
    },
    "BANK_EROSION": {
      label: "Bank Erosion from Streams, Shorelines, or Water Conveyance Channels",
      category: "Soil Category — Soil Erosion Concerns",
      codes: ["390", "391", "395", "396", "578", "614", "643"]
    },
    "SUBSIDENCE": {
      label: "Subsidence",
      category: "Soil Category — Soil Health Concerns",
      codes: ["657"]
    },
    "AIR_EMISSIONS": {
      label: "Air Emissions",
      category: "Air Category — Air Quality Concerns",
      codes: ["422"]
    }
  }
};

const CPPE_LAND_USE_ELIGIBILITY = {
  "391": ["Associated Ag Land", "Crop", "Developed Land", "Farmstead", "Forest", "Other Rural Land", "Pasture", "Protected", "Range"],
  "395": ["Associated Ag Land", "Crop", "Developed Land", "Farmstead", "Forest", "Other Rural Land", "Pasture", "Protected", "Range", "Water"],
  "396": ["Associated Ag Land", "Crop", "Developed Land", "Farmstead", "Forest", "Other Rural Land", "Pasture", "Protected", "Range", "Water"],
  "397": ["Associated Ag Land", "Farmstead", "Other Rural Land", "Pasture", "Range", "Water"],
  "398": ["Associated Ag Land", "Farmstead", "Water"],
  "399": ["Associated Ag Land", "Crop", "Farmstead", "Forest", "Pasture", "Range", "Water"],
  "400": ["Associated Ag Land", "Farmstead", "Water"],
  "578": ["Associated Ag Land", "Crop", "Developed Land", "Farmstead", "Forest", "Other Rural Land", "Pasture", "Protected", "Range", "Water"],
  "614": ["Associated Ag Land", "Crop", "Farmstead", "Forest", "Other Rural Land", "Pasture", "Protected", "Range"]
};
