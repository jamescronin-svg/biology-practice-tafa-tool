// data-practices.js
// Rolling 5-Year NHCP Cycle: National NRCS Conservation Practice Standard (CPS) Metadata
// Resource Concern summaries aligned verbatim to USDA-NRCS National Resource Concern List (May 2026)

const PRACTICE_CATALOG = {
  "390": {
    code: "390",
    name: "Riparian Herbaceous Cover",
    category: "Water Quality / Hydrology",
    cpsRevision: "CPS 390 (Nov 2022)",
    lifespan: "5 years",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Plant: Plant Structure and Composition | Water: Sediment & Nutrients Transported to Surface Water | Soil: Bank Erosion from Streams, Shorelines, or Water Conveyance Channels",
    supportingPractices: {
      "Livestock & Access Control": ["382 Fence", "472 Access Control", "528 Prescribed Grazing", "578 Stream Crossing", "614 Watering Facility", "561 Heavy Use Area Protection"],
      "Up-Gradient & Bank Stabilization": ["580 Streambank and Shoreline Protection", "342 Critical Area Planting", "393 Filter Strip", "395 Stream Habitat Improvement and Management"],
      "Site Prep, Pest & Habitat Mgmt": ["314 Brush Management", "315 Herbaceous Weed Treatment", "647 Early Successional Habitat Development-Management"],
      "Woody Buffer or Upland Cover Alternatives": ["391 Riparian Forest Buffer", "327 Conservation Cover"]
    }
  },
  "420": {
    code: "420",
    name: "Wildlife Habitat Planting",
    category: "Wildlife / Habitat",
    cpsRevision: "CPS 420 (May 2019)",
    lifespan: "5 years",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates (WHEG >= 0.50) | Plant: Plant Structure and Composition; Plant Productivity and Health",
    supportingPractices: {
      "Site Prep & Invasive Control": ["314 Brush Management", "315 Herbaceous Weed Treatment", "338 Prescribed Burning", "340 Cover Crop"],
      "Protection & Long-Term Mgmt": ["382 Fence", "472 Access Control", "528 Prescribed Grazing", "647 Early Successional Habitat Development-Management"],
      "Adjunct Structural / Buffer Practices": ["386 Field Border", "422 Hedgerow Planting", "649 Structures for Wildlife", "390 Riparian Herbaceous Cover"],
      "Forage, Timber, or Erosion Alternatives": ["512 Pasture and Hay Planting", "550 Range Planting", "612 Tree and Shrub Establishment", "342 Critical Area Planting"]
    }
  },
  "422": {
    code: "422",
    name: "Hedgerow Planting",
    category: "Wildlife / Habitat",
    cpsRevision: "CPS 422 (Nov 2024)",
    lifespan: "5 years",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms | Air: Air Emissions | Water: Pesticides & Sediment Transported to Surface Water",
    supportingPractices: {
      "Establishment & Site Prep": ["490 Tree/Shrub Site Preparation", "484 Mulching", "441 Irrigation System, Microirrigation", "382 Fence", "472 Access Control"],
      "Habitat & Pest Augmentation": ["386 Field Border", "420 Wildlife Habitat Planting", "649 Structures for Wildlife", "595 Pest Management Conservation System"],
      "Erosion / Nutrient / Snow Trapping Alternatives": ["380 Windbreak/Shelterbelt Establishment", "391 Riparian Forest Buffer", "393 Filter Strip", "601 Vegetative Barrier", "311 Alley Cropping"]
    }
  },
  "643": {
    code: "643",
    name: "Restoration of Rare or Declining Natural Communities",
    category: "Wildlife / Habitat",
    cpsRevision: "CPS 643 (Mar 2017)",
    lifespan: "1 year",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Plant: Plant Structure and Composition; Plant Productivity and Health | Water: Ponding and Flooding; Sediment Transported to Surface Water",
    supportingPractices: {
      "Engineering & Hydrology": ["356 Dike and Levee", "362 Diversion", "378 Pond", "410 Grade Stabilization Structure", "580 Streambank and Shoreline Protection", "584 Channel Bed Stabilization", "587 Structure for Water Control"],
      "Vegetative & Facilitating": ["327 Conservation Cover", "338 Prescribed Burning", "314 Brush Management", "315 Herbaceous Weed Treatment"],
      "Protection & Management": ["382 Fence", "472 Access Control", "528 Prescribed Grazing", "666 Forest Stand Improvement"],
      "Non-Rare Community or Standard Restoration Alternatives": ["657 Wetland Restoration", "645 Wildlife Habitat Management", "550 Range Planting", "612 Tree and Shrub Establishment"]
    }
  },
  "645": {
    code: "645",
    name: "Wildlife Habitat Management",
    category: "Wildlife / Habitat",
    cpsRevision: "CPS 645 (2026 - NHCP Notice 179)",
    lifespan: "1 year",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates | Plant: Plant Structure and Composition; Plant Pest Pressure",
    supportingPractices: {
      "Fencing, Watering & Access": ["382 Fence", "472 Access Control", "614 Watering Facility"],
      "Disturbance & Pest Management": ["314 Brush Management", "315 Herbaceous Weed Treatment", "595 Pest Management Conservation System"],
      "Screens, Buffers & Nesting Structures": ["386 Field Border", "422 Hedgerow Planting", "649 Structures for Wildlife", "390 Riparian Herbaceous Cover"],
      "More Specific Practice Alternatives": ["420 Wildlife Habitat Planting", "647 Early Successional Habitat Development-Management", "338 Prescribed Burning", "528 Prescribed Grazing", "646 Seasonal Water Management for Wildlife"]
    }
  },
  "646": {
    code: "646",
    name: "Seasonal Water Management for Wildlife",
    category: "Wildlife / Habitat",
    cpsRevision: "CPS 646 (Nov 2024)",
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
    name: "Early Successional Habitat Development-Management",
    category: "Wildlife / Habitat",
    cpsRevision: "CPS 647 (Nov 2022)",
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
    category: "Wildlife / Habitat",
    cpsRevision: "CPS 649 (Sep 2014)",
    lifespan: "5 years",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms",
    supportingPractices: {
      "Habitat & Food/Cover Establishment": ["386 Field Border", "420 Wildlife Habitat Planting", "645 Wildlife Habitat Management", "647 Early Successional Habitat Development-Management"],
      "Fencing, Watering & Livestock Mgmt": ["382 Fence", "472 Access Control", "614 Watering Facility", "528 Prescribed Grazing"],
      "Riparian & Aquatic Enhancement": ["390 Riparian Herbaceous Cover", "391 Riparian Forest Buffer", "395 Stream Habitat Improvement and Management"],
      "Livestock, Human Access, or Erosion Alternatives": ["382 Fence (Livestock Containment)", "575 Trails and Walkways", "410 Grade Stabilization Structure"]
    }
  },
  "657": {
    code: "657",
    name: "Wetland Restoration",
    category: "Water Quality / Hydrology",
    cpsRevision: "CPS 657 (Nov 2024)",
    lifespan: "15 years",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Plant: Plant Structure and Composition | Water: Ponding and Flooding; Sediment & Nutrients Transported to Surface Water | Soil: Subsidence",
    supportingPractices: {
      "Hydraulic & Structural Practices": ["587 Structure for Water Control", "356 Dike and Levee", "410 Grade Stabilization Structure", "362 Diversion", "606 Subsurface Drain"],
      "Vegetative & Pest Management": ["645 Wildlife Habitat Management", "612 Tree and Shrub Establishment", "327 Conservation Cover", "315 Herbaceous Weed Treatment", "314 Brush Management"],
      "Upland Buffers & Livestock Protection": ["393 Filter Strip", "390 Riparian Herbaceous Cover", "382 Fence", "472 Access Control", "528 Prescribed Grazing"],
      "Creation, Enhancement, or Management Alternatives": ["658 Wetland Creation", "659 Wetland Enhancement", "656 Constructed Wetland", "646 Seasonal Water Management for Wildlife"]
    }
  },
  "658": {
    code: "658",
    name: "Wetland Creation",
    category: "Water Quality / Hydrology",
    cpsRevision: "CPS 658 (2026 - NHCP Notice 179)",
    lifespan: "15 years",
    rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms | Plant: Plant Structure and Composition | Water: Ponding and Flooding; Sediment & Nutrients Transported to Surface Water",
    supportingPractices: {
      "Water Control & Embankment Practices": ["356 Dike and Levee", "587 Structure for Water Control", "362 Diversion", "520/521 Pond Sealing or Lining", "410 Grade Stabilization Structure"],
"Vegetative & Habitat Management": ["645 Wildlife Habitat Management", "420 Wildlife Habitat Planting", "612 Tree and Shrub Establishment", "342 Critical Area Planting", "327 Conservation Cover"],
"Upland Buffers, Pest & Livestock Control": ["393 Filter Strip", "315 Herbaceous Weed Treatment", "314 Brush Management", "382 Fence", "472 Access Control"],
"Restoration, Wastewater, or Pond Alternatives": ["657 Wetland Restoration", "659 Wetland Enhancement", "656 Constructed Wetland", "378 Pond"]
}
},
"659": {
code: "659",
name: "Wetland Enhancement",
category: "Water Quality / Hydrology",
cpsRevision: "CPS 659 (Nov 2022)",
lifespan: "15 years",
rcSummary: "Animal: Terrestrial Habitat for Wildlife and Invertebrates; Aquatic Habitat for Fish and Other Organisms; Elevated Water Temperature | Plant: Plant Structure and Composition | Water: Ponding and Flooding; Sediment & Nutrients Transported to Surface Water",
supportingPractices: {
"Hydraulic & Structural Practices": ["587 Structure for Water Control", "356 Dike and Levee", "410 Grade Stabilization Structure", "362 Diversion", "606 Subsurface Drain"],
"Vegetative & Habitat Management": ["645 Wildlife Habitat Management", "420 Wildlife Habitat Planting", "612 Tree and Shrub Establishment", "342 Critical Area Planting", "327 Conservation Cover"],
"Buffers, Pest & Livestock Protection": ["393 Filter Strip", "315 Herbaceous Weed Treatment", "314 Brush Management", "382 Fence", "472 Access Control"],
"Restoration, Creation, or Management Alternatives": ["657 Wetland Restoration", "658 Wetland Creation", "656 Constructed Wetland", "646 Seasonal Water Management for Wildlife"]
}
}
};
