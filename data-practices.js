// data-practices.js
// Rolling 5-Year NHCP Cycle: National NRCS Conservation Practice Standard (CPS) Metadata
// Aligned to 450 H 620 NHCP Notice 181 (Dec 2026) & USDA-NRCS National Resource Concern List (May 2026)

const PRACTICE_CATALOG = {
  // =========================================================================
  // 20 PRIMARY & CO-LEAD BIOLOGY PRACTICES (ESD-WBio & ESD-AqEco)
  // =========================================================================
  "390": {
    code: "390",
    name: "Riparian Herbaceous Cover",
    units: "ac",
    category: "Water Quality / Hydrology",
    primaryBiology: true,
    leadDisciplines: ["ESD-WBio"],
    cpsRevision: "CPS 390 (Nov 2022)",
    lifespan: "5 years",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Plant: Plant Structure and Composition | Water: Sediment & Nutrients Transported to Surface Water | Soil: Bank Erosion from Streams, Shorelines, or Water Conveyance Channels",
    supportingPractices: {
      "Livestock & Access Control": ["382 Fence", "472 Access Control", "528 Prescribed Grazing", "578 Stream Crossing", "614 Watering Facility", "561 Heavy Use Area Protection"],
      "Up-Gradient & Bank Stabilization": ["580 Streambank and Shoreline Protection", "342 Critical Area Planting", "393 Filter Strip", "395 Stream Habitat Improvement"],
      "Site Prep, Pest & Habitat Mgmt": ["314 Brush Management", "315 Herbaceous Weed Treatment", "647 Early Successional Habitat Development/Management"],
      "Woody Buffer or Upland Cover Alternatives": ["391 Riparian Forest Buffer", "327 Conservation Cover"]
    }
  },
  "391": {
    code: "391",
    name: "Riparian Forest Buffer",
    units: "ac",
    category: "Riparian & Forestry",
    primaryBiology: false,
    leadDisciplines: ["ESD-For", "ESD-WBio"],
    cpsRevision: "CPS 391 (Dec 2026)",
    lifespan: "15 years",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Plant: Plant Structure and Composition; Plant Productivity and Health | Water: Sediment & Nutrients Transported to Surface Water | Soil: Bank Erosion from Streams, Shorelines, or Water Conveyance Channels",
    supportingPractices: {
      "Establishment & Site Prep": ["490 Tree/Shrub Site Preparation", "612 Tree and Shrub Establishment", "314 Brush Management", "315 Herbaceous Weed Treatment", "484 Mulching"],
      "Livestock & Access Control": ["382 Fence", "472 Access Control", "528 Prescribed Grazing", "578 Stream Crossing", "614 Watering Facility"],
      "Herbaceous Buffer or Stand Mgmt Alternatives": ["390 Riparian Herbaceous Cover", "393 Filter Strip", "666 Forest Stand Improvement"]
    }
  },
  "395": {
    code: "395",
    name: "Stream Habitat Improvement",
    units: "ac",
    category: "Aquatic / Instream",
    primaryBiology: true,
    leadDisciplines: ["ESD-AqEco"],
    cpsRevision: "CPS 395 (Nov 2026)",
    lifespan: "5 years",
    rcSummary: "Animal: Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Water: Sediment & Nutrients Transported to Surface Water | Soil: Bank Erosion from Streams, Shorelines, or Water Conveyance Channels",
    supportingPractices: {
      "Riparian & Bank Stabilization": ["390 Riparian Herbaceous Cover", "391 Riparian Forest Buffer", "580 Streambank and Shoreline Protection", "584 Channel Bed Stabilization", "342 Critical Area Planting"],
      "Livestock & Crossing Management": ["382 Fence", "472 Access Control", "578 Stream Crossing", "614 Watering Facility"],
      "Passage or Grade Alternatives": ["396 Aquatic Organism Passage", "410 Grade Stabilization Structure"]
    }
  },
  "396": {
    code: "396",
    name: "Aquatic Organism Passage",
    units: "mi",
    category: "Aquatic / Instream",
    primaryBiology: true,
    leadDisciplines: ["ESD-AqEco", "CED-HE"],
    cpsRevision: "CPS 396 (Nov 2022)",
    lifespan: "5 years",
    rcSummary: "Animal: Aquatic Habitat for Fish and Other Organisms | Water: Sediment & Nutrients Transported to Surface Water | Soil: Bank Erosion from Streams, Shorelines, or Water Conveyance Channels",
    supportingPractices: {
      "Channel & Bank Protection": ["580 Streambank and Shoreline Protection", "584 Channel Bed Stabilization", "342 Critical Area Planting", "395 Stream Habitat Improvement"],
      "Riparian Revegetation": ["390 Riparian Herbaceous Cover", "391 Riparian Forest Buffer"],
      "Crossing or Water-Control Alternatives": ["578 Stream Crossing", "410 Grade Stabilization Structure", "587 Structure for Water Control"]
    }
  },
  "397": {
    code: "397",
    name: "Aquaculture Pond",
    units: "ac",
    category: "Aquaculture",
    primaryBiology: false,
    leadDisciplines: ["CED-CCE", "ESD-AqEco"],
    cpsRevision: "CPS 397 (Dec 2026)",
    lifespan: "10 years",
    rcSummary: "Animal: Aquatic Habitat for Fish and Other Organisms | Plant: Plant Pest Pressure",
    supportingPractices: {
      "Water Control, Lining & Supply": ["587 Structure for Water Control", "356 Dike and Levee", "362 Diversion", "520 Pond Sealing or Lining, Compacted Soil Treatment", "521 Pond Sealing or Lining, Geomembrane or Geosynthetic Clay Liner", "533 Pumping Plant"],
      "Stabilization & Protection": ["342 Critical Area Planting", "382 Fence", "410 Grade Stabilization Structure"],
      "General Pond, Tank, or Management Alternatives": ["378 Pond", "398 Fish Raceway or Tank", "399 Fishpond Management"]
    }
  },
  "398": {
    code: "398",
    name: "Fish Raceway or Tank",
    units: "no",
    category: "Aquaculture",
    primaryBiology: true,
    leadDisciplines: ["ESD-AqEco", "CED-DE"],
    cpsRevision: "CPS 398 (Jun 2025)",
    lifespan: "10 years",
    rcSummary: "Animal: Aquatic Habitat for Fish and Other Organisms",
    supportingPractices: {
      "Water Supply & Drainage Infrastructure": ["587 Structure for Water Control", "533 Pumping Plant", "642 Water Well", "606 Subsurface Drain", "430 Irrigation Pipeline", "362 Diversion"],
      "Effluent & Pond Alternatives": ["634 Waste Transfer", "397 Aquaculture Pond"]
    }
  },
  "399": {
    code: "399",
    name: "Fishpond Management",
    units: "ac",
    category: "Aquatic / Pond",
    primaryBiology: true,
    leadDisciplines: ["ESD-AqEco"],
    cpsRevision: "CPS 399 (Jun 2022)",
    lifespan: "1 year",
    rcSummary: "Animal: Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature",
    supportingPractices: {
      "Vegetation, Spoil & Access Control": ["315 Herbaceous Weed Treatment", "342 Critical Area Planting", "382 Fence", "472 Access Control", "587 Structure for Water Control"],
      "New Pond Construction Alternatives": ["397 Aquaculture Pond", "378 Pond"]
    }
  },
  "400": {
    code: "400",
    name: "Bivalve Aquaculture Gear and Biofouling Control",
    units: "ac",
    category: "Aquaculture",
    primaryBiology: true,
    leadDisciplines: ["ESD-AqEco"],
    cpsRevision: "CPS 400 (Dec 2026)",
    lifespan: "1 year",
    rcSummary: "Animal: Aquatic Habitat for Fish and Other Organisms",
    supportingPractices: {
      "Estuary Site Delineation & Access": ["472 Access Control"]
    }
  },
  "420": {
    code: "420",
    name: "Wildlife Habitat Planting",
    units: "ac",
    category: "Wildlife / Habitat",
    primaryBiology: true,
    leadDisciplines: ["ESD-WBio"],
    cpsRevision: "CPS 420 (Dec 2026)",
    lifespan: "5 years",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates (WHEG >= 0.50) | Plant: Plant Structure and Composition; Plant Productivity and Health",
    supportingPractices: {
      "Site Prep & Invasive Control": ["314 Brush Management", "315 Herbaceous Weed Treatment", "338 Prescribed Burning", "340 Cover Crop"],
      "Protection & Long-Term Mgmt": ["382 Fence", "472 Access Control", "528 Prescribed Grazing", "647 Early Successional Habitat Development/Management"],
      "Adjunct Structural / Buffer Practices": ["386 Field Border", "422 Hedgerow Planting", "649 Structures for Wildlife", "390 Riparian Herbaceous Cover"],
      "Forage, Timber, or Erosion Alternatives": ["512 Pasture and Hay Planting", "550 Range Planting", "612 Tree and Shrub Establishment", "342 Critical Area Planting"]
    }
  },
  "422": {
    code: "422",
    name: "Hedgerow Planting",
    units: "ft",
    category: "Wildlife / Habitat",
    primaryBiology: true,
    leadDisciplines: ["ESD-WBio"],
    cpsRevision: "CPS 422 (Oct 2024)",
    lifespan: "5 years",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms | Air: Air Emissions | Water: Pesticides & Sediment Transported to Surface Water",
    supportingPractices: {
      "Establishment & Site Prep": ["490 Tree/Shrub Site Preparation", "484 Mulching", "441 Irrigation System, Microirrigation", "382 Fence", "472 Access Control"],
      "Habitat & Pest Augmentation": ["386 Field Border", "420 Wildlife Habitat Planting", "649 Structures for Wildlife", "595 Pest Management Conservation System"],
      "Erosion / Nutrient / Snow Trapping Alternatives": ["380 Windbreak/Shelterbelt Establishment", "391 Riparian Forest Buffer", "393 Filter Strip", "601 Vegetative Barrier", "311 Alley Cropping"]
    }
  },
  "578": {
    code: "578",
    name: "Stream Crossing",
    units: "no",
    category: "Aquatic / Engineering Co-Lead",
    primaryBiology: false,
    leadDisciplines: ["CED-HE", "ESD-AqEco"],
    cpsRevision: "CPS 578 (Jun 2022)",
    lifespan: "10 years",
    rcSummary: "Animal: Aquatic Habitat for Fish and Other Organisms | Water: Sediment & Nutrients Transported to Surface Water | Soil: Bank Erosion from Streams, Shorelines, or Water Conveyance Channels",
    supportingPractices: {
"Access & Grazing Control": ["382 Fence", "472 Access Control", "528 Prescribed Grazing", "561 Heavy Use Area Protection", "614 Watering Facility"],
"Approach & Bank Stabilization": ["342 Critical Area Planting", "580 Streambank and Shoreline Protection", "390 Riparian Herbaceous Cover", "391 Riparian Forest Buffer"],
"Fish Passage Alternatives": ["396 Aquatic Organism Passage"]
}
},
"614": {
code: "614",
name: "Watering Facility",
units: "no",
category: "Livestock / Engineering Co-Lead",
primaryBiology: false,
leadDisciplines: ["CED-AE", "ESD-WBio"],
cpsRevision: "CPS 614 (Aug 2023R)",
lifespan: "10 years",
rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates | Water: Sediment & Nutrients Transported to Surface Water | Soil: Bank Erosion from Streams, Shorelines, or Water Conveyance Channels",
supportingPractices: {
"Water Supply & Delivery": ["516 Livestock Pipeline", "642 Water Well", "533 Pumping Plant", "378 Pond"],
"Exclusion, Pads & Wildlife Safety": ["382 Fence", "472 Access Control", "561 Heavy Use Area Protection", "342 Critical Area Planting", "528 Prescribed Grazing", "649 Structures for Wildlife"],
"Stream Crossing Alternatives": ["578 Stream Crossing"]
}
},
"643": {
code: "643",
name: "Restoration of Rare or Declining Natural Communities",
units: "ac",
category: "Wildlife / Habitat",
primaryBiology: true,
leadDisciplines: ["ESD-WBio"],
cpsRevision: "CPS 643 (Dec 2026)",
lifespan: "1 year",
rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Plant: Plant Structure and Composition; Plant Productivity and Health | Water: Ponding and Flooding; Sediment Transported to Surface Water",
supportingPractices: {
"Engineering & Hydrology": ["356 Dike and Levee", "362 Diversion", "378 Pond", "410 Grade Stabilization Structure", "580 Streambank and Shoreline Protection", "584 Channel Bed Stabilization", "587 Structure for Water Control"],
"Vegetative & Facilitating": ["420 Wildlife Habitat Planting", "612 Tree and Shrub Establishment", "338 Prescribed Burning", "314 Brush Management", "315 Herbaceous Weed Treatment", "327 Conservation Cover"],
"Protection & Management": ["382 Fence", "472 Access Control", "528 Prescribed Grazing", "666 Forest Stand Improvement"],
"Non-Rare Community or Standard Restoration Alternatives": ["657 Wetland Restoration", "645 Wildlife Habitat Management", "550 Range Planting"]
}
},
"645": {
code: "645",
name: "Wildlife Habitat Management",
units: "ac",
category: "Wildlife / Habitat",
primaryBiology: true,
leadDisciplines: ["ESD-WBio"],
cpsRevision: "CPS 645 (Jul 2026)",
lifespan: "1 year",
rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates | Plant: Plant Structure and Composition; Plant Pest Pressure",
supportingPractices: {
"Fencing, Watering & Access": ["382 Fence", "472 Access Control", "614 Watering Facility"],
"Disturbance & Pest Management": ["314 Brush Management", "315 Herbaceous Weed Treatment", "595 Pest Management Conservation System"],
"Screens, Buffers & Nesting Structures": ["386 Field Border", "422 Hedgerow Planting", "649 Structures for Wildlife", "390 Riparian Herbaceous Cover"],
"More Specific Practice Alternatives": ["420 Wildlife Habitat Planting", "647 Early Successional Habitat Development/Management", "338 Prescribed Burning", "528 Prescribed Grazing", "646 Seasonal Water Management for Wildlife"]
}
},
"646": {
code: "646",
name: "Seasonal Water Management for Wildlife",
units: "ac",
category: "Wildlife / Habitat",
primaryBiology: true,
leadDisciplines: ["ESD-WBio"],
cpsRevision: "CPS 646 (Oct 2024)",
lifespan: "1 year",
rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Water: Ponding and Flooding",
supportingPractices: {
"Water Control & Infrastructure": ["356 Dike and Levee", "587 Structure for Water Control", "533 Pumping Plant", "362 Diversion", "430 Irrigation Pipeline"],
"Vegetation, Pest & Access Control": ["314 Brush Management", "315 Herbaceous Weed Treatment", "338 Prescribed Burning", "382 Fence", "472 Access Control", "420 Wildlife Habitat Planting"],
"Permanent Restoration or Water Storage Alternatives": ["657 Wetland Restoration", "658 Wetland Creation", "614 Watering Facility", "378 Pond"]
}
},
"647": {
code: "647",
name: "Early Successional Habitat Development/Management",
units: "ac",
category: "Wildlife / Habitat",
primaryBiology: true,
leadDisciplines: ["ESD-WBio"],
cpsRevision: "CPS 647 (Dec 2026)",
lifespan: "1 year",
rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms | Plant: Plant Structure and Composition; Plant Productivity and Health",
supportingPractices: {
"Disturbance & Invasive Control": ["338 Prescribed Burning", "394 Firebreak", "314 Brush Management", "315 Herbaceous Weed Treatment", "384 Woody Residue Treatment"],
"Erosion & Livestock Management": ["386 Field Border", "528 Prescribed Grazing", "382 Fence", "472 Access Control", "342 Critical Area Planting"],
"Supplemental Seeding or Forest Stand Alternatives": ["420 Wildlife Habitat Planting", "327 Conservation Cover", "550 Range Planting", "666 Forest Stand Improvement"]
}
},
"649": {
code: "649",
name: "Structures for Wildlife",
units: "no",
category: "Wildlife / Habitat",
primaryBiology: true,
leadDisciplines: ["ESD-WBio"],
cpsRevision: "CPS 649 (Dec 2026)",
lifespan: "5 years",
rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms",
supportingPractices: {
"Habitat & Food/Cover Establishment": ["386 Field Border", "420 Wildlife Habitat Planting", "645 Wildlife Habitat Management", "647 Early Successional Habitat Development/Management"],
"Fencing, Watering & Livestock Mgmt": ["382 Fence", "472 Access Control", "614 Watering Facility", "528 Prescribed Grazing"],
"Riparian & Aquatic Enhancement": ["390 Riparian Herbaceous Cover", "391 Riparian Forest Buffer", "395 Stream Habitat Improvement"],
"Livestock, Human Access, or Erosion Alternatives": ["382 Fence", "575 Trails and Walkways", "410 Grade Stabilization Structure"]
}
},
"657": {
code: "657",
name: "Wetland Restoration",
units: "ac",
category: "Water Quality / Hydrology",
primaryBiology: true,
leadDisciplines: ["ESD-WBio", "CED-WME"],
cpsRevision: "CPS 657 (Oct 2024)",
lifespan: "15 years",
rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Plant: Plant Structure and Composition | Water: Ponding and Flooding; Sediment & Nutrients Transported to Surface Water | Soil: Subsidence",
supportingPractices: {
"Hydraulic & Structural Practices": ["587 Structure for Water Control", "356 Dike and Levee", "410 Grade Stabilization Structure", "362 Diversion", "606 Subsurface Drain"],
"Vegetative & Pest Management": ["420 Wildlife Habitat Planting", "612 Tree and Shrub Establishment", "645 Wildlife Habitat Management", "315 Herbaceous Weed Treatment", "314 Brush Management"],
"Upland Buffers & Livestock Protection": ["393 Filter Strip", "390 Riparian Herbaceous Cover", "327 Conservation Cover", "382 Fence", "472 Access Control", "528 Prescribed Grazing"],
"Creation, Enhancement, or Management Alternatives": ["658 Wetland Creation", "659 Wetland Enhancement", "656 Constructed Wetland", "646 Seasonal Water Management for Wildlife"]
}
},
"658": {
code: "658",
name: "Wetland Creation",
units: "ac",
category: "Water Quality / Hydrology",
primaryBiology: true,
leadDisciplines: ["ESD-WBio", "CED-WME"],
cpsRevision: "CPS 658 (Jul 2026)",
lifespan: "15 years",
rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms | Plant: Plant Structure and Composition | Water: Ponding and Flooding; Sediment & Nutrients Transported to Surface Water",
supportingPractices: {
"Water Control & Embankment Practices": ["356 Dike and Levee", "587 Structure for Water Control", "362 Diversion", "520 Pond Sealing or Lining, Compacted Soil Treatment", "521 Pond Sealing or Lining, Geomembrane or Geosynthetic Clay Liner", "410 Grade Stabilization Structure"],
"Vegetative & Habitat Management": ["645 Wildlife Habitat Management", "420 Wildlife Habitat Planting", "612 Tree and Shrub Establishment", "342 Critical Area Planting", "327 Conservation Cover"],
"Upland Buffers, Pest & Livestock Control": ["393 Filter Strip", "327 Conservation Cover", "382 Fence", "315 Herbaceous Weed Treatment", "314 Brush Management", "382 Fence", "472 Access Control"],
"Restoration, Wastewater, or Pond Alternatives": ["657 Wetland Restoration", "659 Wetland Enhancement", "656 Constructed Wetland", "378 Pond"]
}
},
"659": {
code: "659",
name: "Wetland Enhancement",
units: "ac",
category: "Water Quality / Hydrology",
primaryBiology: true,
leadDisciplines: ["ESD-WBio", "CED-WME"],
cpsRevision: "CPS 659 (Dec 2026)",
lifespan: "15 years",
rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Plant: Plant Structure and Composition | Water: Ponding and Flooding; Sediment & Nutrients Transported to Surface Water",
supportingPractices: {
"Hydraulic & Structural Practices": ["587 Structure for Water Control", "356 Dike and Levee", "410 Grade Stabilization Structure", "362 Diversion", "606 Subsurface Drain"],
"Vegetative & Pest Management": ["420 Wildlife Habitat Planting", "612 Tree and Shrub Establishment", "645 Wildlife Habitat Management", "315 Herbaceous Weed Treatment", "314 Brush Management"],
"Upland Buffers & Livestock Protection": ["393 Filter Strip", "390 Riparian Herbaceous Cover", "327 Conservation Cover", "382 Fence", "472 Access Control", "528 Prescribed Grazing"],
"Creation, Enhancement, or Management Alternatives": ["658 Wetland Creation", "659 Wetland Enhancement", "656 Constructed Wetland", "646 Seasonal Water Management for Wildlife"]
}
},
// ==========================================================================================================
// 46 SUPPORTING & ALTERNATIVE STANDARDS (i.e., primaryBiology: false, (42 below + 391, 397, 578, 614 above))
// ==========================================================================================================
"311": { code: "311", name: "Alley Cropping", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-For"], cpsRevision: "CPS 311 (Dec 2026)", lifespan: "15 years" },
"314": { code: "314", name: "Brush Management", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Rge"], cpsRevision: "CPS 314 (Jun 2025)", lifespan: "1 year" },
"315": { code: "315", name: "Herbaceous Weed Treatment", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Rge"], cpsRevision: "CPS 315 (Dec 2026)", lifespan: "1 year" },
"327": { code: "327", name: "Conservation Cover", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Agr"], cpsRevision: "CPS 327 (Nov 2022)", lifespan: "5 years" },
"338": { code: "338", name: "Prescribed Burning", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Rge"], cpsRevision: "CPS 338 (Oct 2024)", lifespan: "1 year" },
"340": { code: "340", name: "Cover Crop", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Agr"], cpsRevision: "CPS 340 (Jul 2026)", lifespan: "1 year" },
"342": { code: "342", name: "Critical Area Planting", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Agr"], cpsRevision: "CPS 342 (Nov 2022)", lifespan: "5 years" },
"356": { code: "356", name: "Dike and Levee", units: "ft", primaryBiology: false, leadDisciplines: ["CED-HE", "CED-DE"], cpsRevision: "CPS 356 (Nov 2022)", lifespan: "20 years" },
"362": { code: "362", name: "Diversion", units: "ft", primaryBiology: false, leadDisciplines: ["CED-HE"], cpsRevision: "CPS 362 (Nov 2022)", lifespan: "10 years" },
"378": { code: "378", name: "Pond", units: "no", primaryBiology: false, leadDisciplines: ["CED-HE", "CED-DE"], cpsRevision: "CPS 378 (Jun 2022)", lifespan: "20 years" },
"380": { code: "380", name: "Windbreak/Shelterbelt Establishment", units: "ft", primaryBiology: false, leadDisciplines: ["ESD-For"], cpsRevision: "CPS 380 (Jul 2026)", lifespan: "15 years" },
"382": { code: "382", name: "Fence", units: "ft", primaryBiology: false, leadDisciplines: ["ESD-Rge"], cpsRevision: "CPS 382 (Dec 2026)", lifespan: "20 years" },
"384": { code: "384", name: "Woody Residue Treatment", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-For"], cpsRevision: "CPS 384 (Oct 2024)", lifespan: "1 year" },
"386": { code: "386", name: "Field Border", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Agr"], cpsRevision: "CPS 386 (Jul 2026)", lifespan: "5 years" },
"393": { code: "393", name: "Filter Strip", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Agr"], cpsRevision: "CPS 393 (Nov 2022)", lifespan: "5 years" },
"394": { code: "394", name: "Firebreak", units: "ft", primaryBiology: false, leadDisciplines: ["ESD-For"], cpsRevision: "CPS 394 (Dec 2026)", lifespan: "5 years" },
"410": { code: "410", name: "Grade Stabilization Structure", units: "no", primaryBiology: false, leadDisciplines: ["CED-HE", "CED-DE"], cpsRevision: "CPS 410 (Nov 2022)", lifespan: "15 years" },
"430": { code: "430", name: "Irrigation Pipeline", units: "ft", primaryBiology: false, leadDisciplines: ["CED-IE"], cpsRevision: "CPS 430 (Dec 2026)", lifespan: "20 years" },
"441": { code: "441", name: "Irrigation System, Microirrigation", units: "ac", primaryBiology: false, leadDisciplines: ["CED-IE"], cpsRevision: "CPS 441 (Jun 2022)", lifespan: "15 years" },
"472": { code: "472", name: "Access Control", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Rge"], cpsRevision: "CPS 472 (Nov 2022)", lifespan: "10 years" },
"484": { code: "484", name: "Mulching", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Agr"], cpsRevision: "CPS 484 (Dec 2026)", lifespan: "1 year" },
"490": { code: "490", name: "Tree/Shrub Site Preparation", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-For"], cpsRevision: "CPS 490 (Jun 2025)", lifespan: "1 year" },
"512": { code: "512", name: "Pasture and Hay Planting", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Grz"], cpsRevision: "CPS 512 (Jun 2025)", lifespan: "5 years" },
"516": { code: "516", name: "Livestock Pipeline", units: "ft", primaryBiology: false, leadDisciplines: ["CED-AE"], cpsRevision: "CPS 516 (Aug 2023R)", lifespan: "20 years" },
"520": { code: "520", name: "Pond Sealing or Lining, Compacted Soil Treatment", units: "no", primaryBiology: false, leadDisciplines: ["CED-GE"], cpsRevision: "CPS 520 (Jun 2025)", lifespan: "15 years" },
"521": { code: "521", name: "Pond Sealing or Lining, Geomembrane or Geosynthetic Clay Liner", units: "no", primaryBiology: false, leadDisciplines: ["CED-GE"], cpsRevision: "CPS 521 (Jun 2025)", lifespan: "20 years" },
"528": { code: "528", name: "Prescribed Grazing", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Rge", "ESD-Grz"], cpsRevision: "CPS 528 (Dec 2026)", lifespan: "1 year" },
"533": { code: "533", name: "Pumping Plant", units: "no", primaryBiology: false, leadDisciplines: ["CED-AE", "CED-IE"], cpsRevision: "CPS 533 (Jun 2025)", lifespan: "15 years" },
"550": { code: "550", name: "Range Planting", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Rge"], cpsRevision: "CPS 550 (Jun 2025)", lifespan: "5 years" },
"561": { code: "561", name: "Heavy Use Area Protection", units: "ac", primaryBiology: false, leadDisciplines: ["CED-AE"], cpsRevision: "CPS 561 (Jun 2025)", lifespan: "10 years" },
"575": { code: "575", name: "Trails and Walkways", units: "ft", primaryBiology: false, leadDisciplines: ["CED-AE"], cpsRevision: "CPS 575 (Jun 2025)", lifespan: "10 years" },
"580": { code: "580", name: "Streambank and Shoreline Protection", units: "ft", primaryBiology: false, leadDisciplines: ["CED-HE"], cpsRevision: "CPS 580 (Nov 2022)", lifespan: "20 years" },
"584": { code: "584", name: "Channel Bed Stabilization", units: "ft", primaryBiology: false, leadDisciplines: ["CED-HE"], cpsRevision: "CPS 584 (Nov 2022)", lifespan: "20 years" },
"587": { code: "587", name: "Structure for Water Control", units: "no", primaryBiology: false, leadDisciplines: ["CED-WME"], cpsRevision: "CPS 587 (Nov 2022)", lifespan: "20 years" },
"595": { code: "595", name: "Pest Management Conservation System", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-Pst"], cpsRevision: "CPS 595 (Jun 2025)", lifespan: "1 year" },
"601": { code: "601", name: "Vegetative Barrier", units: "ft", primaryBiology: false, leadDisciplines: ["ESD-Agr"], cpsRevision: "CPS 601 (Jul 2026)", lifespan: "5 years" },
"606": { code: "606", name: "Subsurface Drain", units: "ft", primaryBiology: false, leadDisciplines: ["CED-WME"], cpsRevision: "CPS 606 (Jul 2026)", lifespan: "20 years" },
"612": { code: "612", name: "Tree and Shrub Establishment", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-For"], cpsRevision: "CPS 612 (Jun 2025)", lifespan: "15 years" },
"634": { code: "634", name: "Waste Transfer", units: "no", primaryBiology: false, leadDisciplines: ["CED-AE"], cpsRevision: "CPS 634 (Jun 2025)", lifespan: "15 years" },
"642": { code: "642", name: "Water Well", units: "no", primaryBiology: false, leadDisciplines: ["CED-GE"], cpsRevision: "CPS 642 (Jul 2026)", lifespan: "20 years" },
"656": { code: "656", name: "Constructed Wetland", units: "ac", primaryBiology: false, leadDisciplines: ["CED-EE", "ESD-AqEco"], cpsRevision: "CPS 656 (Dec 2026)", lifespan: "15 years" },
"666": { code: "666", name: "Forest Stand Improvement", units: "ac", primaryBiology: false, leadDisciplines: ["ESD-For"], cpsRevision: "CPS 666 (Jun 2025)", lifespan: "10 years" }
};
