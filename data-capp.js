// data-capp.js — FY27 National CAPP Values for 11 NRCS Biology Practices
const CAPP_LAND_USES = [
  "Associated Ag Land",
  "Crop",
  "Developed Land",
  "Farmstead",
  "Forest",
  "Other Rural Land",
  "Pasture",
  "Range",
  "Water"
];

const CAPP_DATA = {
  "390": {
    name: "Riparian Herbaceous Cover",
    narratives: {
      "00N": {
        title: "Basic Riparian Herbaceous Cover",
        description: "Plant a relatively narrow strip between crop and a riparian forest buffer or stream edge with stiff-stemmed grasses and / or perennial forbs to help slow water and trap nutrients as well as address any existing underground drainage in the area.",
        concerns: [
          { category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Sediment transported to surface water)", component: "Sediment from erosion sources", scores: { "Associated Ag Land": 40, "Crop": 20, "Developed Land": 20, "Farmstead": 20, "Forest": 30, "Pasture": 40, "Range": 30 } },
          { category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Elevated water temperature)", component: "Water temperature effects on aquatic habitat", scores: { "Associated Ag Land": 30, "Crop": 30, "Developed Land": 30, "Farmstead": 30, "Forest": 30, "Other Rural Land": 30, "Pasture": 30, "Range": 30 } },
          { category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 50, "Crop": 20, "Forest": 20, "Pasture": 20, "Range": 20 } },
          { category: "Soil (Concentrated erosion)", concern: "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)", component: "Bank erosion from streams, shorelines or water conveyance channels", scores: { "Associated Ag Land": 25, "Crop": 25, "Developed Land": 25, "Farmstead": 25, "Forest": 25, "Other Rural Land": 25, "Pasture": 25, "Range": 25 } },
          { category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint nitrogen surface loss", scores: { "Associated Ag Land": 20, "Crop": 25, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 25 } },
          { category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint phosphorus surface loss", scores: { "Associated Ag Land": 20, "Crop": 25, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 20 } },
          { category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 20, "Farmstead": 20, "Forest": 20, "Other Rural Land": 20, "Pasture": 20, "Range": 20 } },
          { category: "Plants (Degraded plant condition)", concern: "Plant Health (Plant productivity and health)", component: "Plant productivity and health", scores: { "Associated Ag Land": 20, "Crop": 5, "Farmstead": 5, "Forest": 10, "Pasture": 5, "Range": 10 } },
          { category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to groundwater)", component: "Nonpoint nitrogen leaching loss", scores: { "Associated Ag Land": 15, "Crop": 15, "Developed Land": 15, "Farmstead": 15, "Forest": 15, "Other Rural Land": 15, "Pasture": 15 } },
          { category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to groundwater)", component: "Nonpoint phosphorus leaching loss", scores: { "Associated Ag Land": 15, "Crop": 15, "Developed Land": 15, "Farmstead": 15, "Forest": 15, "Other Rural Land": 15, "Pasture": 15 } },
          { category: "Water (Field pesticide loss)", concern: "Water Quality (Pesticides transported to surface water)", component: "Nonpoint pesticide drift to surface water", scores: { "Associated Ag Land": 15, "Crop": 15, "Developed Land": 15, "Farmstead": 15, "Forest": 15, "Other Rural Land": 15, "Pasture": 15, "Range": 15 } },
          { category: "Plants (Pest pressure)", concern: "Plant Health (Plant pest pressure)", component: "Plant pest pressure", scores: { "Associated Ag Land": 15, "Crop": 15, "Farmstead": 15, "Forest": 15, "Pasture": 15, "Range": 0 } },
          { category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
          { category: "Water (Source water depletion)", concern: "Water Quantity (Groundwater depletion)", component: "Groundwater depletion", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
          { category: "Water (Weather resilience)", concern: "Water Quantity (Naturally available moisture use)", component: "Moisture management", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
          { category: "Soil (Wind and water erosion)", concern: "Soil Erosion (Sheet and rill erosion)", component: "Sheet and rill erosion", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
          { category: "Water (Source water depletion)", concern: "Water Quantity (Surface water depletion)", component: "Surface water depletion", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
          { category: "Animals (Livestock production limitation)", concern: "Livestock Health (Feed and forage balance)", component: "Feed and forage balance", scores: { "Crop": 5, "Forest": 5, "Pasture": 5, "Range": 15 } },
          { category: "Plants (Degraded plant condition)", concern: "Plant Health (Plant structure and composition)", component: "Plant structure and composition", scores: { "Forest": 5, "Pasture": 5, "Range": 10 } },
          { category: "Water (Weather resilience)", concern: "Water Quantity (Ponding and flooding)", component: "Ponding and flooding", scores: { "Associated Ag Land": 5, "Crop": 5, "Developed Land": 5, "Farmstead": 5, "Forest": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } },
          { category: "Plants (Pest pressure)", concern: "Plant Health (Plant pest pressure)", component: "Invasive species", scores: { "Forest": 5 } }
        ]
      },
      "01N": {
        title: "Riparian Herbaceous Cover Designed for Fish and Wildlife",
        description: "Plant a relatively wide strip in the transitional zone between upland and stream habitats with diverse, native vegetation including cool and warm season grasses, forbs and wildflowers with varying bloom times to provide food, connectivity and / or escape or thermal cover for wildlife.",
        concerns: [
          { category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 30, "Crop": 30, "Developed Land": 30, "Farmstead": 30, "Forest": 30, "Other Rural Land": 30, "Pasture": 30, "Range": 30 } },
          { category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 30, "Crop": 30, "Developed Land": 30, "Farmstead": 30, "Forest": 30, "Other Rural Land": 30, "Pasture": 30, "Range": 30 } },
          { category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Elevated water temperature)", component: "Water temperature effects on aquatic habitat", scores: { "Associated Ag Land": 30, "Crop": 30, "Developed Land": 30, "Farmstead": 30, "Forest": 30, "Other Rural Land": 30, "Pasture": 30, "Range": 30 } },
          { category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 50, "Crop": 20, "Forest": 20, "Pasture": 20, "Range": 20 } },
          { category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint nitrogen surface loss", scores: { "Associated Ag Land": 20, "Crop": 25, "Pasture": 20 } },
          { category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint phosphorus surface loss", scores: { "Associated Ag Land": 20, "Crop": 25, "Pasture": 20 } }
        ]
      },
      "02N": {
        title: "Increase Width of Existing Riparian Herbaceous Cover",
        description: "Increase width of existing riparian herbaceous cover to improve the efficacy of the herbaceous cover in addressing identified resource concerns.",
        concerns: [
          { category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 5, "Crop": 5, "Farmstead": 5, "Pasture": 5, "Range": 5 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 5, "Crop": 5, "Farmstead": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint nitrogen surface loss", scores: { "Crop": 5 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint phosphorus surface loss", scores: { "Crop": 5 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Sediment transported to surface water)", component: "Sediment from erosion sources", scores: { "Crop": 5 } }
]
},
"03N": {
title: "Increase Width of Existing Riparian Herbaceous Cover (Variant)",
description: "Increase width of existing riparian herbaceous cover to improve the efficacy of the herbaceous cover in addressing identified resource concerns.",
concerns: [
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 5, "Crop": 5, "Farmstead": 5, "Pasture": 5, "Range": 5 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 5, "Crop": 5, "Farmstead": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint nitrogen surface loss", scores: { "Crop": 5 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint phosphorus surface loss", scores: { "Crop": 5 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Sediment transported to surface water)", component: "Sediment from erosion sources", scores: { "Crop": 5 } }
]
}
}
},

"391": {
    name: "Riparian Forest Buffer",
    narratives: {
      "00N": { title: "Riparian Forest Buffer", description: "Establish woody riparian vegetation along streams, lakes, or wetlands.", concerns: [] },
      "00N-CRP-R": { title: "Riparian Forest Buffer (CRP)", description: "CRP-aligned woody riparian buffer establishment.", concerns: [] },
      "03N": { title: "Increase Width of Existing Riparian Forest Buffer", description: "Expand existing buffer width for habitat, shade, and filtration.", concerns: [] }
    }
  },
  "395": {
    name: "Stream Habitat Improvement",
    narratives: {
      "00N": { title: "Stream Habitat Improvement", description: "Improve instream and riparian habitat in degraded reaches (SVAP < 5).", concerns: [] },
      "01N": { title: "Stream Habitat Improvement (Targeted Variant)", description: "Targeted instream complexity, refuge, or native-species isolation.", concerns: [] }
    }
  },
  "396": {
    name: "Aquatic Organism Passage",
    narratives: {
      "00N": { title: "Aquatic Organism Passage", description: "Restore longitudinal movement for fish and aquatic organisms.", concerns: [] }
    }
  },
  "397": {
    name: "Aquaculture Pond",
    narratives: {
      "00N": { title: "Aquaculture Pond", description: "Construct an earthen pond for aquaculture production.", concerns: [] }
    }
  },
  "398": {
    name: "Fish Raceway or Tank",
    narratives: {
      "00N": { title: "Fish Raceway or Tank", description: "Install intensive tank or raceway production units.", concerns: [] }
    }
  },
  "399": {
    name: "Fishpond Management",
    narratives: {
      "00N": { title: "Fishpond Management", description: "Improve water quality, depth diversity, or habitat in an existing pond.", concerns: [] }
    }
  },
  "400": {
    name: "Bivalve Aquaculture Gear and Biofouling Control",
    narratives: {
      "00N": { title: "Bivalve Aquaculture Gear and Biofouling Control", description: "Manage marine bivalve culture gear and biofouling onshore.", concerns: [] }
    }
  },
  
"420": {
name: "Wildlife Habitat Planting",
narratives: {
"00N": {
title: "Wildlife Habitat Planting (Standard)",
description: "Establish wildlife habitat by planting herbaceous vegetation or shrubs when wildlife habitat evaluation indicates a benefit in altering the current vegetative conditions (species diversity, richness, structure and pattern). Implementation will meet minimum NRCS planning criteria of '50' percent of the habitat potential for the species of concern as identified in a State-approved habitat evaluation protocol (e.g., Wildlife Habitat Evaluation Guide).",
concerns: [
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 75, "Crop": 75, "Forest": 75, "Pasture": 75, "Range": 75 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40 } },
{ category: "Soil (Soil quality limitations)", concern: "Soil Health (Aggregate instability)", component: "Aggregate instability", scores: { "Developed Land": 10 } },
{ category: "Soil (Soil quality limitations)", concern: "Soil Health (Organic matter depletion)", component: "Organic matter depletion", scores: { "Associated Ag Land": 10, "Crop": 5, "Forest": 5, "Other Rural Land": 10, "Pasture": 5, "Range": 5 } },
{ category: "Soil (Soil quality limitations)", concern: "Soil Health (Soil organism habitat loss or degradation)", component: "Soil organism habitat loss or degradation", scores: { "Associated Ag Land": 10, "Crop": 5, "Forest": 5, "Other Rural Land": 10, "Pasture": 5, "Range": 5 } },
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 5, "Crop": 5, "Developed Land": 5, "Farmstead": 5, "Forest": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } }
]
},
"01N": {
title: "Augmenting Existing Wildlife Habitat",
description: "Augmenting wildlife habitat on sites where there is existing habitat by inter-planting herbaceous vegetation or shrubs for species of concern considering vegetation diversity, richness, structure and pattern.",
concerns: [
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 5, "Crop": 5, "Farmstead": 5, "Forest": 5 } }
]
}
}
},
"422": {
name: "Hedgerow Planting",
narratives: {
"00N": {
title: "Wildlife Hedgerow",
description: "Establish woody plants in a linear design to provide fish and wildlife habitat to include food, cover and corridors for terrestrial wildlife; enhanced pollen, nectar and nesting habitat for pollinators; food, cover and shade for aquatic organisms that lie in adjacent streams or water courses.",
concerns: [
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Other Rural Land": 40, "Pasture": 40 } },
{ category: "Water (Field pesticide loss)", concern: "Water Quality (Pesticides transported to surface water)", component: "Nonpoint pesticide drift to surface water", scores: { "Associated Ag Land": 15, "Crop": 30, "Developed Land": 30, "Farmstead": 30, "Other Rural Land": 30, "Pasture": 15, "Range": 15 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 15, "Crop": 15, "Forest": 15, "Pasture": 15, "Range": 15 } },
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Elevated water temperature)", component: "Water temperature effects on aquatic habitat", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10, "Water": 10 } }
]
},
"01N": {
title: "Beetle Bank",
description: "Establish grasses and / or woody plants on a mound constructed in a linear design to provide shelter and overwintering habitat for predaceous and beneficial invertebrates as a component of integrated pest management.",
concerns: [
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 15, "Crop": 15, "Forest": 15, "Pasture": 15, "Range": 15 } },
{ category: "Plants (Pest pressure)", concern: "Plant Health (Plant pest pressure)", component: "Plant pest pressure", scores: { "Associated Ag Land": 5, "Crop": 10, "Farmstead": 5 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 5, "Crop": 5, "Developed Land": 5, "Farmstead": 5, "Other Rural Land": 5 } }
]
},
"02N": {
title: "Hedgerow Screen",
description: "Establish woody plants and / or tall grasses in a linear design to block residues associated with an agricultural operation.",
concerns: [
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of particulate matter (PM) and PM precursors)", component: "PM - dust from unpaved roads", scores: { "Associated Ag Land": 50, "Crop": 50, "Farmstead": 50, "Forest": 50, "Other Rural Land": 50, "Pasture": 50, "Range": 50 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of particulate matter (PM) and PM precursors)", component: "PM - windblown dust", scores: { "Associated Ag Land": 50, "Crop": 50, "Farmstead": 50, "Forest": 50, "Other Rural Land": 50, "Pasture": 50, "Range": 50 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of particulate matter (PM) and PM precursors)", component: "PM - pesticide drift", scores: { "Associated Ag Land": 50, "Crop": 50, "Farmstead": 50, "Forest": 50, "Pasture": 50, "Range": 50 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Objectionable odor)", component: "Odor - nitrogen fertilizer", scores: { "Associated Ag Land": 50, "Crop": 50, "Forest": 50, "Pasture": 50 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of particulate matter (PM) and PM precursors)", component: "PM - nitrogen fertilizer", scores: { "Associated Ag Land": 50, "Crop": 50, "Forest": 50, "Pasture": 50 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of airborne reactive nitrogen)", component: "Reactive nitrogen - nitrogen fertilizer", scores: { "Associated Ag Land": 50, "Crop": 50, "Forest": 50, "Pasture": 50 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of particulate matter (PM) and PM precursors)", component: "PM - dust from field operations", scores: { "Crop": 50, "Pasture": 50 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Objectionable odor)", component: "Odor - confined animal activities", scores: { "Farmstead": 50 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of particulate matter (PM) and PM precursors)", component: "PM - confined animal activities", scores: { "Farmstead": 50 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of airborne reactive nitrogen)", component: "Reactive nitrogen - confined animal activities", scores: { "Farmstead": 50 } },
{ category: "Water (Field pesticide loss)", concern: "Water Quality (Pesticides transported to surface water)", component: "Nonpoint pesticide drift to surface water", scores: { "Associated Ag Land": 15, "Crop": 30, "Developed Land": 30, "Farmstead": 30, "Other Rural Land": 30, "Pasture": 15, "Range": 15 } },
{ category: "Soil (Wind and water erosion)", concern: "Soil Erosion (Wind erosion)", component: "Wind erosion", scores: { "Associated Ag Land": 25, "Crop": 15, "Farmstead": 25, "Other Rural Land": 25 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 15, "Crop": 15, "Forest": 15, "Pasture": 15, "Range": 15 } }
]
}
}
},

"578": {
    name: "Stream Crossing",
    narratives: {
      "00N": { title: "Stream Crossing", description: "Controlled livestock or equipment crossing.", concerns: [] },
      "01N": { title: "Stream Crossing (Variant 01N)", description: "Site-specific crossing configuration.", concerns: [] },
      "02N": { title: "Stream Crossing (Variant 02N)", description: "Site-specific crossing configuration.", concerns: [] }
    }
  },
  "614": {
    name: "Watering Facility",
    narratives: {
      "00N": { title: "Watering Facility", description: "Provide off-stream or controlled water for livestock and wildlife.", concerns: [] }
    }
  },
  
"643": {
name: "Restoration of Rare or Declining Natural Communities",
narratives: {
"00N": {
title: "Restoration of Rare or Declining Natural Communities (General)",
description: "Reestablish abiotic (physical and chemical) and biotic (biological) conditions necessary to support rare or declining natural assemblages of native plants and animals in situations where it is not possible to meet target conditions solely through implementation of annual management actions such as prescribed burning, prescribed grazing, forest stand improvement, or pest management.",
concerns: [
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40, "Water": 50 } },
{ category: "Soil (Wind and water erosion)", concern: "Soil Erosion (Wind erosion)", component: "Wind erosion", scores: { "Associated Ag Land": 30, "Developed Land": 50, "Forest": 40, "Range": 20 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40 } },
{ category: "Soil (Wind and water erosion)", concern: "Soil Erosion (Sheet and rill erosion)", component: "Sheet and rill erosion", scores: { "Associated Ag Land": 20, "Developed Land": 20, "Forest": 30, "Range": 20 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Seeps)", component: "Seeps", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Sediment transported to surface water)", component: "Sediment from erosion sources", scores: { "Forest": 10, "Range": 10 } },
{ category: "Plants (Degraded plant condition)", concern: "Plant Health (Plant structure and composition)", component: "Plant structure and composition", scores: { "Forest": 5, "Pasture": 5, "Range": 5 } }
]
},
"01N": {
title: "Low-Tech Stream & Floodplain Restoration (BDAs / PALS)",
description: "Restoration of streams and associated floodplains using low-tech structures (such as beaver dam analogs or other stick-and-stone structures) to kick-start natural ecological and hydrologic processes required for maintenance of healthy and functioning streams and associated floodplains.",
concerns: [
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 5, "Crop": 5, "Forest": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5, "Water": 5 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 5, "Crop": 5, "Developed Land": 5, "Farmstead": 5, "Forest": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 5, "Crop": 5, "Forest": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } }
]
},
"02N": {
title: "Oyster Reef Restoration",
description: "Restoration of an oyster reef on shallow subtidal, subaqueous soils without harvest.",
concerns: [
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 40, "Crop": 40, "Water": 40 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10, "Water": 10 } }
]
}
}
},
"645": {
name: "Upland Wildlife Habitat Management",
narratives: {
"00N": {
title: "Upland Wildlife Habitat Management (Standard)",
description: "Enable movement and / or provide food and cover to sustain wildlife that inhabit uplands.",
concerns: [
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 20, "Farmstead": 20, "Forest": 20, "Other Rural Land": 20, "Pasture": 20, "Range": 20 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 15, "Crop": 15, "Forest": 15, "Pasture": 15, "Range": 15 } },
{ category: "Plants (Degraded plant condition)", concern: "Plant Health (Plant productivity and health)", component: "Plant productivity and health", scores: { "Associated Ag Land": 15, "Forest": 15 } },
{ category: "Plants (Degraded plant condition)", concern: "Plant Health (Plant structure and composition)", component: "Plant structure and composition", scores: { "Forest": 15 } }
]
},
"01N": {
title: "High - Upland Wildlife Habitat Management",
description: "High - Enable movement and / or provide food and cover to sustain wildlife that inhabit uplands. Application of this practice will exceed and improve upon minimum planning criteria for wildlife habitat; improvement is required even if wildlife habitat evaluation score already exceeds planning criteria.",
concerns: [
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40 } },
{ category: "Plants (Degraded plant condition)", concern: "Plant Health (Plant productivity and health)", component: "Plant productivity and health", scores: { "Associated Ag Land": 15, "Forest": 15 } }
]
}
}
},
"646": {
name: "Seasonal Water Management for Wildlife",
narratives: {
"00N": {
title: "Shallow Water Habitat",
description: "Inundate lands to provide habitat for fish and / or wildlife such as shorebirds, waterfowl, wading birds, mammals, fish, reptiles, amphibians and other species that require shallow water for at least a part of their life cycle. Implementation is on lands where water can be impounded or regulated by diking, excavating, ditching and / or flooding and on floodplain areas that provide refuge habitats for native fish during high flow periods.",
concerns: [
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40, "Water": 40 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 10, "Other Rural Land": 40, "Pasture": 40, "Range": 40 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Ponding and flooding)", component: "Ponding and flooding", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } }
]
}
}
},
"647": {
name: "Early Successional Habitat Development",
narratives: {
"00N": {
title: "Early Successional Habitat",
description: "Manage plant succession to develop and maintain early successional habitat that benefits desired wildlife and / or natural communities.",
concerns: [
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40 } },
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 40, "Forest": 40, "Water": 40 } },
{ category: "Plants (Degraded plant condition)", concern: "Plant Health (Plant structure and composition)", component: "Plant structure and composition", scores: { "Forest": 15, "Pasture": 15, "Range": 15 } },
{ category: "Plants (Degraded plant condition)", concern: "Plant Health (Plant productivity and health)", component: "Plant productivity and health", scores: { "Range": 5 } },
{ category: "Soil (Wind and water erosion)", concern: "Soil Erosion (Wind erosion)", component: "Wind erosion", scores: { "Associated Ag Land": 5, "Crop": 5, "Forest": 5 } }
]
}
}
},
"649": {
name: "Structures for Wildlife",
narratives: {
"00N": {
title: "Structures for Wildlife",
description: "Install a structure to replace or modify a missing or deficient wildlife habitat component. This includes installing structures to provide loafing, escape, nesting, rearing, roosting, perching and / or basking habitat and modification of existing structures to minimize the risks of injury or mortality to wildlife.",
concerns: [
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40 } },
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10, "Water": 10 } }
]
}
}
},
"657": {
name: "Wetland Restoration",
narratives: {
"00N": {
title: "Wetland Restoration (Standard)",
description: "Restore the abiotic factors of a former or degraded wetland where the hydrology or soils have been altered to provide wildlife habitat or address another resource concern.",
concerns: [
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 90, "Crop": 90, "Forest": 50, "Pasture": 90, "Range": 90 } },
{ category: "Soil (Soil quality limitations)", concern: "Soil Health (Subsidence)", component: "Subsidence", scores: { "Associated Ag Land": 50, "Crop": 50, "Forest": 50, "Pasture": 50, "Range": 50 } },
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40, "Water": 40 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40, "Water": 40 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint nitrogen surface loss", scores: { "Associated Ag Land": 30, "Crop": 30, "Developed Land": 25, "Forest": 20, "Pasture": 25 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Seasonal high water table)", component: "Seasonal high water table", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 20, "Farmstead": 20, "Forest": 20, "Other Rural Land": 20, "Pasture": 20, "Range": 20 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Seeps)", component: "Seeps", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 20, "Farmstead": 20, "Forest": 20, "Other Rural Land": 20, "Pasture": 20, "Range": 20 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint phosphorus surface loss", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 15, "Forest": 10, "Pasture": 15 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Sediment transported to surface water)", component: "Sediment from erosion sources", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 15, "Forest": 10, "Pasture": 15 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Naturally available moisture use)", component: "Moisture management", scores: { "Associated Ag Land": 15, "Crop": 15, "Developed Land": 15, "Farmstead": 15, "Forest": 15, "Other Rural Land": 15, "Pasture": 15, "Range": 15 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to groundwater)", component: "Nonpoint nitrogen leaching loss", scores: { "Crop": 10, "Developed Land": 15, "Pasture": 15 } },
{ category: "Water (Source water depletion)", concern: "Water Quantity (Groundwater depletion)", component: "Groundwater depletion", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Ponding and flooding)", component: "Ponding and flooding", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
{ category: "Water (Source water depletion)", concern: "Water Quantity (Surface water depletion)", component: "Surface water depletion", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } }
]
},
"01N": {
title: "Wetland Hydrology on Drained Temperate/Boreal Histosols",
description: "Restoration of the wetland hydrology on temperate or boreal histosols that have been previously drained.",
concerns: [
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 90, "Crop": 90, "Forest": 50, "Pasture": 90, "Range": 90 } },
{ category: "Soil (Soil quality limitations)", concern: "Soil Health (Subsidence)", component: "Subsidence", scores: { "Associated Ag Land": 50, "Crop": 50, "Forest": 50, "Pasture": 50, "Range": 50 } },
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40, "Water": 40 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint nitrogen surface loss", scores: { "Associated Ag Land": 30, "Crop": 30, "Developed Land": 25, "Forest": 20, "Pasture": 25 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Seasonal high water table)", component: "Seasonal high water table", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 20, "Farmstead": 20, "Forest": 20, "Other Rural Land": 20, "Pasture": 20, "Range": 20 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Seeps)", component: "Seeps", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 20, "Farmstead": 20, "Forest": 20, "Other Rural Land": 20, "Pasture": 20, "Range": 20 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint phosphorus surface loss", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 15, "Forest": 10, "Pasture": 15 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Sediment transported to surface water)", component: "Sediment from erosion sources", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 15, "Forest": 10, "Pasture": 15 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Naturally available moisture use)", component: "Moisture management", scores: { "Associated Ag Land": 15, "Crop": 15, "Developed Land": 15, "Farmstead": 15, "Forest": 15, "Other Rural Land": 15, "Pasture": 15, "Range": 15 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to groundwater)", component: "Nonpoint nitrogen leaching loss", scores: { "Crop": 10, "Developed Land": 15, "Pasture": 15 } },
{ category: "Water (Source water depletion)", concern: "Water Quantity (Groundwater depletion)", component: "Groundwater depletion", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Ponding and flooding)", component: "Ponding and flooding", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
{ category: "Water (Source water depletion)", concern: "Water Quantity (Surface water depletion)", component: "Surface water depletion", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } }
]
}
}
},
"658": {
name: "Wetland Creation",
narratives: {
"00N": {
title: "Wetland Creation",
description: "Establish wetland hydrology, hydrophytic vegetation, and desired wetland functions on a site that is capable of supporting wetland characteristics and was historically a non-wetland.",
concerns: [
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 90, "Crop": 90, "Forest": 50, "Pasture": 90, "Range": 90 } },
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40, "Water": 40 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint nitrogen surface loss", scores: { "Associated Ag Land": 30, "Crop": 30, "Developed Land": 25, "Forest": 20, "Pasture": 25 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to surface water)", component: "Nonpoint phosphorus surface loss", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 15, "Forest": 10, "Pasture": 15 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Sediment transported to surface water)", component: "Sediment from erosion sources", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 15, "Forest": 10, "Pasture": 15 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 20, "Farmstead": 20, "Forest": 10, "Other Rural Land": 20, "Pasture": 20, "Range": 20 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Naturally available moisture use)", component: "Moisture management", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
{ category: "Water (Field sediment, nutrient and pathogen loss)", concern: "Water Quality (Nutrients transported to groundwater)", component: "Nonpoint nitrogen leaching loss", scores: { "Crop": 10, "Developed Land": 5, "Pasture": 5 } },
{ category: "Water (Source water depletion)", concern: "Water Quantity (Groundwater depletion)", component: "Groundwater depletion", scores: { "Associated Ag Land": 5, "Crop": 5, "Developed Land": 5, "Farmstead": 5, "Forest": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Ponding and flooding)", component: "Ponding and flooding", scores: { "Associated Ag Land": 5, "Crop": 5, "Developed Land": 5, "Farmstead": 5, "Forest": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } },
{ category: "Water (Source water depletion)", concern: "Water Quantity (Surface water depletion)", component: "Surface water depletion", scores: { "Associated Ag Land": 5, "Crop": 5, "Developed Land": 5, "Farmstead": 5, "Forest": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } }
]
}
}
},
"659": {
name: "Wetland Enhancement",
narratives: {
"00N": {
title: "Wetland Enhancement",
description: "Augment wetland functions beyond the original natural conditions on a former, degraded, or naturally functioning wetland site to increase the capacity of specific wetland functions.",
concerns: [
{ category: "Soil (Soil quality limitations)", concern: "Soil Health (Subsidence)", component: "Subsidence", scores: { "Associated Ag Land": 50, "Crop": 50, "Forest": 50, "Pasture": 50, "Range": 50 } },
{ category: "Animals (Aquatic habitat)", concern: "Aquatic Habitat (Aquatic habitat for fish and other organisms)", component: "Aquatic habitat for fish and other organisms", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40, "Water": 40 } },
{ category: "Animals (Terrestrial habitat)", concern: "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)", component: "Terrestrial habitat for wildlife and invertebrates", scores: { "Associated Ag Land": 40, "Crop": 40, "Developed Land": 40, "Farmstead": 40, "Forest": 40, "Other Rural Land": 40, "Pasture": 40, "Range": 40, "Water": 40 } },
{ category: "Air (Air quality emissions)", concern: "Air Quality (Emissions of greenhouse gases - GHGs)", component: "GHGs - carbon stock", scores: { "Associated Ag Land": 15, "Crop": 15, "Forest": 25, "Pasture": 15, "Range": 15 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Seasonal high water table)", component: "Seasonal high water table", scores: { "Associated Ag Land": 20, "Crop": 20, "Developed Land": 20, "Farmstead": 20, "Forest": 20, "Other Rural Land": 20, "Pasture": 20, "Range": 20 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Naturally available moisture use)", component: "Moisture management", scores: { "Associated Ag Land": 15, "Crop": 15, "Developed Land": 15, "Farmstead": 15, "Forest": 15, "Other Rural Land": 15, "Pasture": 15, "Range": 15 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Seeps)", component: "Seeps", scores: { "Associated Ag Land": 15, "Crop": 15, "Developed Land": 15, "Farmstead": 15, "Forest": 15, "Other Rural Land": 15, "Pasture": 15, "Range": 15 } },
{ category: "Water (Weather resilience)", concern: "Water Quantity (Ponding and flooding)", component: "Ponding and flooding", scores: { "Associated Ag Land": 10, "Crop": 10, "Developed Land": 10, "Farmstead": 10, "Forest": 10, "Other Rural Land": 10, "Pasture": 10, "Range": 10 } },
{ category: "Water (Source water depletion)", concern: "Water Quantity (Groundwater depletion)", component: "Groundwater depletion", scores: { "Associated Ag Land": 5, "Crop": 5, "Developed Land": 5, "Farmstead": 5, "Forest": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } },
{ category: "Water (Source water depletion)", concern: "Water Quantity (Surface water depletion)", component: "Surface water depletion", scores: { "Associated Ag Land": 5, "Crop": 5, "Developed Land": 5, "Farmstead": 5, "Forest": 5, "Other Rural Land": 5, "Pasture": 5, "Range": 5 } }
]
}
}
}
};
