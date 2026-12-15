// FY2027 National CPPE Values & Rationales
const CPPE_DATA = {
  "390": {
    "name": "Riparian Herbaceous Cover",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation and surface litter reduces erosive water energy on the planted site."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Dense herbaceous vegetation reduces erosion from wind."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation reduces erosive energy of concentrated flows."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation and dense roots protects and binds the soil making it resistant to water flow erosion."
      },
      {
        "concern": "Compaction",
        "score": 4,
        "label": "+4",
        "rationale": "Root penetration and organic matter helps restore soil structure."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 4,
        "label": "+4",
        "rationale": "Increased vegetative matter and its breakdown increases soil organic matter."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 2,
        "label": "+2",
        "rationale": "Increased vegetation will increase salt uptake and increased organic matter may tie up salts and other chemicals."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "+1",
        "rationale": "Increased diversity of live root impacts food and shelter"
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "+1",
        "rationale": "Improved aggregation with perennial root system and organic matter turnover."
      },
      {
        "concern": "Ponding and Flooding",
        "score": -2,
        "label": "-2",
        "rationale": "Riparian cover and vegetation will promote flooding and ponding"
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "Plants uptake excess water."
      },
      {
        "concern": "Seeps",
        "score": 2,
        "label": "+2",
        "rationale": "Plants uptake excess water."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 5,
        "label": "+5",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 5,
        "label": "+5",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "vegetation traps pathogens providing increased opportunity for solar and microbial action to destroy some"
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "Riparian areas capture and delay pathogen movement and increase pathogen mortality.  Soil microbial activity enhances competition with pathogens."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation protects soil surface and traps sediment, nutrients and other materials."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action reduces runoff and traps adsorbed pesticides."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "Pesticide degradation may be improved by increased soil organic matter and biological activity."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action filters sediment, and some plants may take up heavy metals."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action may result in metal uptake by some plants."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action increases infiltration and reduces runoff."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action may result in some uptake by plants."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetative cover reduces wind erosion and provides a stable area which stops saltating particles."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment and management of cover creates or maintains the desired plant community."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 1,
        "label": "+1",
        "rationale": "These sites may be used as feed and forage by livestock if the intended purpose is maintained."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "If wildlife is focus, establishment of riparian herbaceous cover may provide food or cover for wildlife species"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 3,
        "label": "+3",
        "rationale": "Herbaceous plants provide some shade and protect banks, improving aquatic habitat"
      },
      {
        "concern": "Elevated water temperature",
        "score": 3,
        "label": "+3",
        "rationale": "Herbaceous plants provide some shade and protect banks, moderating stream temperature."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "Reduced energy due to conversion of crop to permanent cover.  Reduced energy due to ephemeral gully erosion management. Potential for biomass product."
      }
    ]
  },
  "391": {
    "name": "Riparian Forest Buffer",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation and surface litter reduces erosive water energy on the planted site."
      },
      {
        "concern": "Wind Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation creates a wind shadow and reduces erosive wind velocities and provides a stable area which stops saltating particles."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation reduces erosive energy of concentrated flows."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Reduces runoff and erosion."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 4,
        "label": "+4",
        "rationale": "Roots of vegetation binds the soil making it resistant to water flow erosion."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Depending on initial conditions, root penetration and organic matter deposition will help restore soil structure."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 4,
        "label": "+4",
        "rationale": "Increased vegetative matter and its breakdown increases soil organic matter."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Increased vegetation will increase salt uptake and increased organic matter may tie up salts and other chemicals."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 5,
        "label": "+5",
        "rationale": "Root turnover and litter/detritus from permanent vegetation increases organic matter and organism habitat."
      },
      {
        "concern": "Aggregate Instability",
        "score": 4,
        "label": "+4",
        "rationale": "Roots and organic matter from permanent vegetation improves soil stability."
      },
      {
        "concern": "Ponding and Flooding",
        "score": -1,
        "label": "-1",
        "rationale": "Trees or shrubs increase infiltration but may retard flood water movement from the site."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "Plants uptake excess water."
      },
      {
        "concern": "Seeps",
        "score": 1,
        "label": "+1",
        "rationale": "Plants uptake excess water."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 3,
        "label": "+3",
        "rationale": "Permanent vegetation reduces wind and creates a microclimate where available water is used more efficiently."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 5,
        "label": "+5",
        "rationale": "Plants and soil organisms in the buffer will utilize nutrients.  The buffer will filter out suspended particles to which nutrients are attached."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 5,
        "label": "+5",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Riparian areas capture and delay pathogen movement and thereby increase their mortality."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Riparian areas capture and delay pathogen movement and increase pathogen mortality.  Soil microbial activity enhances competition with pathogens."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 5,
        "label": "+5",
        "rationale": "Vegetation protects soil surface and traps sediment, nutrients and other materials."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Trees, shrubs and other vegetation reduce runoff, trap adsorbed pesticides, take up pesticide residues and may intercept pesticide drift."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Trees, shrubs, and other vegetation take up pesticide residues.  Also, pesticide degradation may be improved by increased soil organic matter and biological activity."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "The action filters sediment, and some plants may take up heavy metals."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action may result in metal uptake by some plants."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action increases infiltration and reduces runoff."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action may result in some uptake by plants."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation reduces erosive wind velocities and provides a stable area which stops saltating particles."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Objectionable Odor",
        "score": 1,
        "label": "+1",
        "rationale": "Tree canopy creates turbulence increasing air mixing and diffusing odors"
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 5,
        "label": "+5",
        "rationale": "Buffer establishment and management creates or maintains the desired plant community."
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": 1,
        "label": "+1",
        "rationale": "Where livestock occur adjacent to buffer shelter from wind and weather is available"
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "+5",
        "rationale": "Improved plant diversity and quality and quantity of vegetation provides food, cover, and shelter for wildlife."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 5,
        "label": "+5",
        "rationale": "Trees and shrubs intercept precipitation and provide infiltration sites to reduce runoff; this improves water quality and aquatic habitat."
      },
      {
        "concern": "Elevated water temperature",
        "score": 5,
        "label": "+5",
        "rationale": "Riparian forest canopy shades streams and rivers, moderating water temperatures."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "Convert land use from more to less intensive operations"
      }
    ]
  },
  "395": {
    "name": "Stream Habitat Improvement",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation and dense roots protects and binds the soil making it resistant to water flow erosion."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Improved vegetation and management will reduce nutrients entering the stream and provide filtration of other contaminants"
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Improved vegetation and management will reduce streambank erosion and improve channel stability."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "+4",
        "rationale": "Management and improvement measures create or maintain the  health and vigor of desired riparian and aquatic plant communities."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Management and improvement measures create or maintain the desired riparian and aquatic plant communities."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 3,
        "label": "+3",
        "rationale": "Riparian improvements associated with stream habitat improvement will improve food, cover, space, and water quality, and where applicable, water quantity for riparian species and their habitats."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 5,
        "label": "+5",
        "rationale": "Aquatic habitat is improved providing food, cover, and space for fish and wildlife."
      },
      {
        "concern": "Elevated water temperature",
        "score": 4,
        "label": "+4",
        "rationale": "Restoration of riparian conditions will contribute to moderation of stream temperatures."
      }
    ]
  },
  "396": {
    "name": "Aquatic Organism Passage",
    "unit": "mi",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Reduced peak flows downstream from impoundment."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Removal of barriers to aquatic organism movement could improve runoff and stream conveyance capacities - potentially decreasing flooding."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "Habitat requirements of other aquatic or terrestrial species may be positively affected"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 5,
        "label": "+5",
        "rationale": "Allows local movement; connects distinct patches of habitat, increasing  aquatic habitat connectivity."
      },
      {
        "concern": "Elevated water temperature",
        "score": 3,
        "label": "+3",
        "rationale": "Improving aquatic passage could reduce pooling and standing water within stream channel potentially reducing heating."
      }
    ]
  },
  "397": {
    "name": "Aquaculture Pond",
    "unit": "ac",
    "landUses": [
      "Range",
      "Pasture",
      "Farmstead",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Excavated aquaculture ponds have potential to collect, store runoff during storm events"
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": -2,
        "label": "-2",
        "rationale": "Discharge of wastewater from these ponds can result in the contamination of surface water with nutrients and organics, but contamination would be minimal when practice standard is properly implemented"
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": -2,
        "label": "-2",
        "rationale": "Wastewater discharge  from ponds could result in groundwater contamination, but contamination would be minimal when practice standard is properly implemented"
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": -2,
        "label": "-2",
        "rationale": "Fish pathogens from facility wastewater could be discharged into surface waters and infect wild fish"
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 1,
        "label": "+1",
        "rationale": "Aquatic vegetation is managed to maintain the desired riparian and aquatic plant communities and control undesired species"
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 1,
        "label": "+1",
        "rationale": "Aquatic vegetation is managed to maintain the desired riparian and aquatic plant communities and control undesired species"
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 4,
        "label": "+4",
        "rationale": "Aquaculture pond allows appropriate feeding for commercial production of fish and other aquatic organisms"
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": 4,
        "label": "+4",
        "rationale": "Aquaculture pond provides appropriate conditions for aquaculture production"
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 4,
        "label": "+4",
        "rationale": "Aquaculture pond allows appropriate water quantity, quality, and distribution for commercial production of fish and other aquatic organisms"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 4,
        "label": "+4",
        "rationale": "Ponds  provide incidental use by aquatic species and prevent nutrients and pathogens from reaching receiving waterbodies"
      },
      {
        "concern": "Elevated water temperature",
        "score": -2,
        "label": "-2",
        "rationale": "Pond water discharges will be warmer than ambient temperature of receiving waters."
      }
    ]
  },
  "398": {
    "name": "Fish Raceway or Tank",
    "unit": "no",
    "landUses": [
      "Farmstead",
      "Water"
    ],
    "effects": [
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "When this practice standard is properly implemented, this can result in slight to moderate improvement in nutrient discharge from raceways"
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "When this practice standard is properly implemented, this can result in slight to moderate improvement in nutrient discharge from raceways"
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 4,
        "label": "+4",
        "rationale": "Fish raceway or tank allows appropriate feeding for aquaculture production"
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": 4,
        "label": "+4",
        "rationale": "Fish raceway or tank provides appropriate conditions for aquaculture production"
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 4,
        "label": "+4",
        "rationale": "Fish raceway or tank provides appropriate water quality and quantity for aquaculture production"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 4,
        "label": "+4",
        "rationale": "Fish raceway or tank improves aquatic habitat for aquatic organisms, assists species restoration, and  reduces nutrients and pathogens discharges into receiving waterbodies"
      },
      {
        "concern": "Elevated water temperature",
        "score": -1,
        "label": "-1",
        "rationale": "Water discharges are generally warmer than ambient temperature of receiving waters"
      }
    ]
  },
  "399": {
    "name": "Fishpond Management",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Farmstead",
      "Water"
    ],
    "effects": [
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil"
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Undesired aquatic vegetation is controlled by management."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "+4",
        "rationale": "Unsuitable aquatic plants are managed to maintain habitat values."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Unsuitable aquatic plants are controlled."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 4,
        "label": "+4",
        "rationale": "Expands option for high-quality livestock water while considering the impacts on nutrient management"
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 4,
        "label": "+4",
        "rationale": "Improves habitat that provide additional wildlife habitat within or around the impoundment for cover and breeding purposes"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 5,
        "label": "+5",
        "rationale": "Purpose is to habitat management of impounded water for aquatic species."
      }
    ]
  },
  "400": {
    "name": "Bivalve Aquaculture Gear and Biofouling Control",
    "unit": "ac",
    "landUses": [
      "Farmstead",
      "Water"
    ],
    "effects": [
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Fouling organisms will be removed from nets and cages and from the aqueous environment reducing organics in localized surface waters"
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "By removing fouling organisms material infected with pathogens or diseased organisms will also be removed from the local aquatic environment."
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": 2,
        "label": "+2",
        "rationale": "Management of shellfish cages to support shellfish production"
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 3,
        "label": "+3",
        "rationale": "Management to improve water quality and quantity, by allowing food and waste exchange to support shellfish production"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 5,
        "label": "+5",
        "rationale": "Bivalves filter nutrients and organisms out of the water.  Aquaculture production increases and increased water filtration improves aquatic habitat."
      }
    ]
  },
  "420": {
    "name": "Wildlife Habitat Planting",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Increased vegetation and cover will improve infiltration and decrease soil detachment by water."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "An increase in vegetation and cover will protect the soil surface and decrease soil detachment by wind."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "An increase in perennial vegetation and cover will improve infiltration, protect the soil surface and decrease soil detachment by concentrated flow."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Increased cover will reduce runoff."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation and cover can reduce overland flow.  Permanent roots stabilize site."
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will increase roots and organic matter, helping to restore soil structure."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Establishing permanent vegetation will increase biomass production, infiltration and  root establishment."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "+1",
        "rationale": "Increased diversity of live root impacts food and shelter"
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "+1",
        "rationale": "Improved aggregation with perennial root system and organic matter turnover."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Wildlife habitat plantings may potentially intercept nutrients prior to reaching surface water."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Wildlife habitat plantings may potentially intercept sediment prior to reaching surface water."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Wildlife habitat plantings may reduce runoff and trap adsorbed pesticides."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Wildlife habitat plantings may potentially intercept salts prior to reaching surface water."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 3,
        "label": "+3",
        "rationale": "Establishment of permanent vegetation may provide competition that would slow the spread of noxious plants."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 3,
        "label": "+3",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 3,
        "label": "+3",
        "rationale": "Plants selected are adapted and suited."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "+5",
        "rationale": "Wildlife habitat is established by planting herbaceous plants or shrubs"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 2,
        "label": "+2",
        "rationale": "Benefit realized when planting in association with stream or other water body"
      },
      {
        "concern": "Elevated water temperature",
        "score": 4,
        "label": "+4",
        "rationale": "Benefit realized when planting adjacent to stream"
      }
    ]
  },
  "422": {
    "name": "Hedgerow Planting",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Dense vegetation traps saltating particles."
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "+1",
        "rationale": "Root development in the footprint of the practice will improve soil structure and porosity."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 2,
        "label": "+2",
        "rationale": "Permanent vegetation increases soil organic matter in the footprint of the practice."
      },
      {
        "concern": "Drifted Snow",
        "score": 2,
        "label": "+2",
        "rationale": "Tall vegetation will trap snow upwind of structures and animal concentration areas."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Nutrients from runoff are removed when the strips of vegetation are established where they can intercept overland flow or wind-borne soil."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Sediment from runoff are removed when the strips of vegetation are established where they can intercept overland flow or wind-borne soil."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action reduces pesticide drift and may reduce runoff and erosion.  Also, the borders may attract beneficial insects or trap insect pests which reduce the need for pesticide applications."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 2,
        "label": "+2",
        "rationale": "Permanent rows of trees or shrubs can reduce wind erosion and intercept and trap airborne particles and ammonia."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Objectionable Odor",
        "score": 2,
        "label": "+2",
        "rationale": "Can be used to intercept and filter odorous gases."
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": 2,
        "label": "+2",
        "rationale": "Permanent rows of trees or shrubs can intercept and trap airborne ammonia."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Plants selected will be maintained at optimal growing conditions for the intended purpose."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 5,
        "label": "+5",
        "rationale": "Plants selected are adapted and suited."
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": 1,
        "label": "+1",
        "rationale": "Hedgerows can provide some shade and protection from wind."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "If designed to benefit wildlife, may provide food, cover, shelter or habitat connectivity for wildlife species"
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "+1",
        "rationale": "Use of this practice along small streams increases shade and moderates stream temperatures."
      }
    ]
  },
  "578": {
    "name": "Stream Crossing",
    "unit": "no",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 5,
        "label": "+5",
        "rationale": "Crossing will prevent sloughing and erosion due to traffic on streambanks. Excluding animals, people and vehicles reduces disturbance of soil and vegetation."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "A controlled access crossing does not allows animals access a to stream, which may reduce the impacts of animal waste on surface water quality."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": -2,
        "label": "-2",
        "rationale": "The crossing allows animals easier access to stream, which may result in the deposit of animal waste in the stream."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "A controlled access crossing does not allows animals access a to stream, which may reduce the impacts of animal waste on surface water quality."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Crossing will prevent stream bank erosion and stream bottom sediment displacement."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 2,
        "label": "+2",
        "rationale": "Improved distribution of animals makes forage more readily available to livestock."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 2,
        "label": "+2",
        "rationale": "Crossings facilitate access to water."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 3,
        "label": "+3",
        "rationale": "Stream Crossings facilitate access to water and reduce the sediment volume"
      }
    ]
  },
  "614": {
    "name": "Watering Facility",
    "unit": "no",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Increased vegetated cover due to better distribution of water reduces soil erosion."
      },
      {
        "concern": "Wind Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Increased vegetated cover due to better distribution of water reduces soil erosion."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Increased vegetated cover due to better distribution of water reduces soil erosion."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Increased grass cover due to better distribution of water will retard flows decreasing opportunity for classic erosion."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 4,
        "label": "+4",
        "rationale": "By providing an alternate water source animal traffic on streambanks is removed reducing erosion."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 4,
        "label": "+4",
        "rationale": "When used in place of a in-stream water source, this action decreases manure deposition in stream."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Improved vegetation due to better distribution of animals will filter and reduce water borne contaminants.  In addition, better distribution of animals results in less concentration of contaminants."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action tends to concentrate animals, however, getting animals out of the stream will keep them cleaner and reduce contact with manure-borne pathogens."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Water development will decrease livestock trampling in wet areas and nearby streams."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Improved vegetation due to better distribution of water will filter and reduce water borne contaminants.  In addition, better distribution of animals results in less concentration of contaminants."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Better distribution of animals away from surface water reduces the risk of salt contamination from manures."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Available water to facilitate grazing management improves growth and vigor of plants."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 2,
        "label": "+2",
        "rationale": "Improved distribution of animals makes forage more readily available to livestock."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 5,
        "label": "+5",
        "rationale": "Facilities supply water at remote locations."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "Provides dependable water supply to livestock and wildlife in areas where surface water is scarce."
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "+1",
        "rationale": "Purpose of practice is to protect vegetation along water courses, which in turn moderates stream temperatures."
      },
      {
        "concern": "Energy Efficiency of Equipment and Facilities",
        "score": 1,
        "label": "+1",
        "rationale": "May be used for water collection from recirculating equipment such as plate coolers."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "Water level telemetry can be used to reduce travel time and trips to monitor."
      }
    ]
  },
  "643": {
    "name": "Restoration of Rare or Declining Natural Communities",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "+5",
        "rationale": "Restores abiotic conditions necessary to support a rare or declining natural community"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 5,
        "label": "+5",
        "rationale": "Improvement in cases where aquatic habitats / systems are focus"
      },
      {
        "concern": "Elevated water temperature",
        "score": 2,
        "label": "+2",
        "rationale": "Restoration of habitat adjacent to streams or water bodies will moderate surface water temperatures."
      }
    ]
  },
  "645": {
    "name": "Wildlife Habitat Management",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Maintenance and management of permanent vegetation and cover will improve infiltration and decrease soil detachment by water."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Maintenance and management of permanent vegetation and cover will protect the soil surface and decrease soil detachment by wind."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Maintenance and management of perennial vegetation and cover will improve infiltration, protect the soil surface and decrease soil detachment by concentrated flow.."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Maintenance and management of vegetation and cover will reduce runoff.."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Maintenance and management of vegetation and cover can reduce overland flow. Permanent roots stabilize site."
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "+1",
        "rationale": "Maintenance and management of permanent vegetation continues to increase roots and organic matter, helping to restore soil structure."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Maintaining and managing permanent vegetation continues to increase biomass production, infiltration and root establishment."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "+1",
        "rationale": "Maintenance and management of vegetation continues to increase diversity of live root impacting food and shelter."
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "+1",
        "rationale": "Improved aggregation with perennial root system and organic matter turnover."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Maintained and managed wildlife habitat may potentially intercept sediment prior to reaching surface water."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Maintained and managed wildlife habitat plantings may reduce runoff and trap adsorbed pesticides."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Managed and maintained wildlife habitat plantings may potentially intercept salts prior to reaching surface water."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetative cover reduces wind erosion and fugitive dust generation."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation is managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 3,
        "label": "+3",
        "rationale": "Plants are managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 3,
        "label": "+3",
        "rationale": "Management and improvement measures create or maintain the desired plant communities."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "+5",
        "rationale": "Habitat is maintained or improved for the benefit of wildlife"
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "+1",
        "rationale": "Sound management of upland vegetation tends to improve watershed conditions."
      }
    ]
  },
  "646": {
    "name": "Seasonal Water Management for Wildlife",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Organic matter oxidation is reduced in flooded areas.  Where soil moisture is enhanced vegetative growth will be increased."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Shallow water pools will provide temporary runoff flow and flood storage however it will also hold shallow water ponds and flood fields in a controlled manner"
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Not Applicable"
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "vegetation, microbes, and sediments may trap"
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": -1,
        "label": "-1",
        "rationale": "The action requires ponding water, which will increase infiltration in ponded areas.  Infiltrating waters may leach pathogens."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Ponding slows water velocity, allowing sediment to settle."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation and anaerobic conditions trap heavy metals."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action requires ponding water which will increase infiltration in ponded areas.  Infiltrating waters may leach heavy metals."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": -1,
        "label": "-1",
        "rationale": "The action requires ponding water which will increase infiltration in ponded areas, which may carry soluble salts to groundwater."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 1,
        "label": "+1",
        "rationale": "Management of water to establish vegetation desirable for wildlife is expected to retard invasive plants."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Moist soil management creates or maintains the desired plant community."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "+5",
        "rationale": "Provides essential habitat elements for wildlife requiring standing or pooled water for a portion of their life cycle"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 5,
        "label": "+5",
        "rationale": "Provides access to seasonal standing water for fish species during critical rearing periods."
      }
    ]
  },
  "647": {
    "name": "Early Successional Habitat Development/Management",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "+4",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Plants selected are adapted and suited."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "+5",
        "rationale": "Plant succession is managed to provide habitat for wildlife species requiring early successional habitat for all or part of their life cycle"
      },
      {
        "concern": "Elevated water temperature",
        "score": -2,
        "label": "-2",
        "rationale": "Removal of shade-producing canopy along streams will lead to an increase in surface water temperature, especially during low flows."
      }
    ]
  },
  "649": {
    "name": "Structures for Wildlife",
    "unit": "no",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 4,
        "label": "+4",
        "rationale": "Structure replaces or modifies a missing or deficient wildlife habitat component"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 3,
        "label": "+3",
        "rationale": "Structure replaces or modifies a missing or deficient wildlife habitat component"
      }
    ]
  },
  "657": {
    "name": "Wetland Restoration",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Water ponding promotes growth of wetland vegetation and reduces decomposition of soil organic matter."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Provides temporary flood storage reducing flooding and ponding; design encourages controlled ponding/flooding"
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Not Applicable"
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Wetland systems will utilize dissolved nutrients and trap sediment-attached nutrients and organics."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Pathogens are trapped in the wetland."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "System traps sediment."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation and anaerobic conditions trap heavy metals."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Any salts in surface runoff will be detained in the wetland. Some wetland plants may take up salts."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 3,
        "label": "+3",
        "rationale": "The accumulation of organic matter and sediments sequester carbon.  However, anaerobic conditions can promote the generation of methane."
      },
      {
        "concern": "Objectionable Odor",
        "score": -1,
        "label": "-1",
        "rationale": "Anaerobic conditions can promote the generation of hydrogen sulfide and other odorous compounds."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Re-establishment of abiotic conditions supports restoration of desired plant community helping to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "+4",
        "rationale": "Re-establishment of abiotic conditions supports restoration of a productive and healthy plant community."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Re-establishment of abiotic conditions supports restoration of a plant community that provides desired structure and compositions."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "There may be potential to benefit wildlife dependent upon vegetation communities associated with wetland edges or wildlife dependent on wetlands for all or a portion of their lifecycle."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "Benefit to wetland dependent aquatic organisms, as well as  water quality and hydrologic benefits to stream dependent aquatic organisms."
      }
    ]
  },
  "658": {
    "name": "Wetland Creation",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Organic Matter Depletion",
        "score": 2,
        "label": "+2",
        "rationale": "Water ponding promotes growth of wetland vegetation and reduces decomposition of soil organic matter."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Provides temporary flood storage reducing flooding and ponding; design encourages controlled ponding/flooding"
      },
      {
        "concern": "Seasonal High Water Table",
        "score": -1,
        "label": "-1",
        "rationale": "Increases infiltration to subsurface water."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 2,
        "label": "+2",
        "rationale": "Not Applicable"
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Wetland systems will utilize dissolved nutrients and trap sediment-attached nutrients and organics."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Pathogens are trapped in the wetland."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "System traps sediment."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation and anaerobic conditions trap heavy metals."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Any salts in surface runoff will be detained in the wetland. Some wetland plants may take up salts."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 3,
        "label": "+3",
        "rationale": "The accumulation of organic matter and sediments sequester carbon.  However, anaerobic conditions can promote the generation of methane."
      },
      {
        "concern": "Objectionable Odor",
        "score": -1,
        "label": "-1",
        "rationale": "Anaerobic conditions can promote the generation of hydrogen sulfide and other odorous compounds."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Creation of abiotic conditions supports establishment of desired plant community helping to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "+4",
        "rationale": "Creation of abiotic conditions supports establishment of a productive and healthy plant community."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Creation of abiotic conditions supports establishment of a plant community that provides desired structure and compositions."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "If creation of a wetland on land that was not historically wetland is not to the detriment of species present, there may be potential to benefit wildlife dependent upon vegetation communities associated with wetland edges or wildlife dependent on wetlands for all or a portion of their lifecycle."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "If creation of a wetland on land that was not historically wetland is not to the detriment of species present, there may be potential to benefit wetland dependent aquatic organisms, as well as  water quality and hydrologic benefits to stream dependent aquatic organisms with creation of a wetland."
      }
    ]
  },
  "659": {
    "name": "Wetland Enhancement",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Water ponding promotes growth of wetland vegetation and reduces decomposition of soil organic matter."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Provides temporary flood storage reducing flooding and ponding; design encourages controlled ponding/flooding"
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Not Applicable"
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Wetland systems will utilize dissolved nutrients and trap sediment-attached nutrients and organics."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Pathogens are trapped in the wetland."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "System traps sediment."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation and anaerobic conditions trap heavy metals."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Any salts in surface runoff will be detained in the wetland. Some wetland plants may take up salts."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "The accumulation of organic matter and sediments sequester carbon.  However, anaerobic conditions can promote the generation of methane."
      },
      {
        "concern": "Objectionable Odor",
        "score": -1,
        "label": "-1",
        "rationale": "Anaerobic conditions can promote the generation of hydrogen sulfide and other odorous compounds."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of abiotic conditions supports enhancement of desired plant community helping to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of abiotic conditions supports enhancement of a productive and healthy plant community."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of abiotic conditions supports enhancement of a plant community that provides desired structure and compositions."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "There may be potential to benefit wildlife dependent upon vegetation communities associated with wetland edges or wildlife dependent on wetlands for all or a portion of their lifecycle."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "Benefit to wetland dependent aquatic organisms, as well as water quality and hydrologic benefits to stream dependent aquatic organisms, though there is potential to decrease habitat for some nontarget wildlife."
      }
    ]
  },
  "311": {
    "name": "Alley Cropping",
    "unit": "ac",
    "landUses": [
      "Crop"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 5,
        "label": "+5",
        "rationale": "Vegetation and surface litter reduce raindrop impact and slow runoff water increasing infiltration."
      },
      {
        "concern": "Wind Erosion",
        "score": 5,
        "label": "+5",
        "rationale": "Tall vegetation creates a wind shadow, reduces erosive wind velocities and provides a stable area which stops saltating particles."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 5,
        "label": "+5",
        "rationale": "Vegetation reduces erosive energy of concentrated water flows reducing detachment of soil particles."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation and surface litter reduces the flows contributing to gully erosion."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Root penetration and organic matter helps restore soil structure."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 5,
        "label": "+5",
        "rationale": "Roots and vegetative matter from permanent vegetation increases organic matter."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Plants may take up some salts, and increased root penetration improves infiltration that may lead to increased leaching."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 5,
        "label": "+5",
        "rationale": "Roots and vegetative matter from permanent vegetation increases organism habitat."
      },
      {
        "concern": "Aggregate Instability",
        "score": 4,
        "label": "+4",
        "rationale": "Root penetration and organic matter input improves stability"
      },
      {
        "concern": "Ponding and Flooding",
        "score": 2,
        "label": "+2",
        "rationale": "Reduced runoff results in increased water infiltration which will slightly reduce the potential for flooding or ponding."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "Plants uptake excess water."
      },
      {
        "concern": "Seeps",
        "score": 1,
        "label": "+1",
        "rationale": "Plants uptake excess water."
      },
      {
        "concern": "Drifted Snow",
        "score": 3,
        "label": "+3",
        "rationale": "Snow is captured by tree/shrub crowns and deposited between rows."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 2,
        "label": "+2",
        "rationale": "Tall vegetation reduces wind speeds and creates microclimate that uses available water more efficiently."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 3,
        "label": "+3",
        "rationale": "Tall vegetation reduces wind speeds and evapotranspiration allowing more efficient use of available water."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Plants and soil organisms uptake nutrients."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Plants and soil organisms uptake nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Ground vegetation captures and delays pathogen movement and thereby increase their mortality."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Improved vegetation encourages infiltration of surface water and associated pathogens, but increased plant vigor and microbial activity reduces pathogen numbers."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation retards sediment-laden water to allow it to drop sediment load."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Trees and shrubs take up pesticide residues and may intercept pesticide drift.  Also, the practice reduces runoff and erosion."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Trees and shrubs take up pesticide residues.  Also, pesticide degradation may be improved by increased soil organic matter and biological activity."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Growing plants will take up metals."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action may promote increased uptake due to vigorous plant growth."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation encourages infiltration, which reduces the amount of surface runoff."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action may promote increased salinity uptake due to vigorous plant growth.."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation can serve as windbreak, reducing erosive wind velocities and providing a stable area which stops saltating particles."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Objectionable Odor",
        "score": 1,
        "label": "+1",
        "rationale": "Presence of tall vegetation promotes air turbulence and mixing, accelerating odor dissipation."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 3,
        "label": "+3",
        "rationale": "Plants are selected for desirable composition and structural characteristics."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 1,
        "label": "+1",
        "rationale": "The quality and quantity of feed and forage plants is enhanced by improving the microclimate."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 3,
        "label": "+3",
        "rationale": "Trees and shrubs may be selected and managed to enhance food, cover, and/or shelter for desired wildlife species."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "Depending on previous land uses, alley cropping management operations may be comparatively more energy-efficient."
      }
    ]
  },
  "314": {
    "name": "Brush Management",
    "unit": "ac",
    "landUses": [
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Reduction of brush canopy will increase  herbaceous ground cover resulting in increased infiltration, reduced overland flow and reduced soil detachment.  There may be a temporary increase in exposure of the soil surface following mechanical treatment."
      },
      {
        "concern": "Wind Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Reduction of brush canopy will increase  herbaceous ground cover resulting in increased infiltration, reduced overland flow and reduced soil detachment.  There may be a temporary increase in exposure of the soil surface following mechanical treatment."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Reduction of brush canopy will increase  herbaceous ground cover resulting in increased infiltration, reduced overland flow and reduced soil detachment.  There may be a temporary increase in exposure of the soil surface following mechanical treatment."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Runoff is reduced by increased ground cover."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 2,
        "label": "+2",
        "rationale": "There will be increased moisture availability and plant use efficiency caused by decrease in undesirable species."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Removal of undesirable woody species will increase hydrologic-enhanced vegetative cover long term"
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The decrease is due to improved plant cover and increased infiltration, reducing overland flow and runoff."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "Pesticides may be used to control brush."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Removal of vegetation by burning can increase short-term CO2 emissions.  Removal of woody biomass can also increase CO2 emissions.  However, in arid regions, removal of woody biomass (leaving onsite) will also reduce GHG emissions from wildfire."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 5,
        "label": "+5",
        "rationale": "There will be a removal of competition to increase desirable plant community health, vigor, and biodiversity."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "The removal of competition increases desirable plant community health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 5,
        "label": "+5",
        "rationale": "The removal of woody plant species will result in desired plant composition and structural changes."
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 4,
        "label": "+4",
        "rationale": "Management reduces live woody fuel loads."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 4,
        "label": "+4",
        "rationale": "The reduction of undesirable brush species increases production of forage to help meet nutritional and productive needs for livestock when livestock forage demand is balanced."
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": -1,
        "label": "-1",
        "rationale": "Removal of woody plant cover decreases potential livestock shelter."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 3,
        "label": "+3",
        "rationale": "Plant communities modified to enhance wildlife habitat."
      }
    ]
  },
  "315": {
    "name": "Herbaceous Weed Treatment",
    "unit": "ac",
    "landUses": [
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Increased health and vigor of desirable plant species after removal of herbaceous weeds will increase perennial ground cover thereby decreasing sheet and rill erosion."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Increased health and vigor of desirable plant species increases ground cover, decreasing wind erosion."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Increased health and vigor of desirable plant species increases ground cover, decreasing  erosion potential."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Increased health and vigor of desirable plant species after removal of herbaceous weeds will increase perennial ground cover and decrease  erosion potential."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Removal of pervasive plants will result in more desirable plant leaves, stems and roots per area which builds organic matter holding more surface water."
      },
      {
        "concern": "Groundwater Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Removal of pervasive plants will result in more desirable plant leaves, stems and roots per area which allows water to go to groundwater instead of runoff."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "Pesticides may be used to control vegetation."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": -1,
        "label": "-1",
        "rationale": "Lack of root systems to hold pesticide movement"
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Removal of vegetation by burning can increase short-term CO2 emissions.  However, there should be a positive long-term carbon sequestration effect from herbaceous weed control, especially when used to release desired deep-rooted perennial species."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 5,
        "label": "+5",
        "rationale": "There will be a removal of competition to increase desirable plant community health, vigor, and biodiversity."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "The removal of competition increases desirable plant community health, vigor, and biodiversity."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 5,
        "label": "+5",
        "rationale": "Undesirable species will be removed by physical, chemical, or biological means to make it suitable for the desired plant community."
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 4,
        "label": "+4",
        "rationale": "Management of herbaceous vegetation may reduce fuel loads."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 4,
        "label": "+4",
        "rationale": "The reduction of undesirable  species increases production of forage that meets nutritional and productive needs for livestock."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 4,
        "label": "+4",
        "rationale": "Improvement in composition, structure, amount, and availability of desired plants for terrestrial food, cover and shelter."
      }
    ]
  },
  "327": {
    "name": "Conservation Cover",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Increased vegetation and cover will improve infiltration and decrease soil detachment by water."
      },
      {
        "concern": "Wind Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "An increase in vegetation and cover will protect the soil surface and decrease soil detachment by wind."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "An increase in perennial vegetation and cover will improve infiltration, protect the soil surface and decrease soil detachment by concentrated flow."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Increased cover will reduce runoff."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 2,
        "label": "+2",
        "rationale": "Better vegetation and cover can reduce overland flow.  Permanent roots stabilize site."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Permanent vegetation will increase roots and organic matter and result in less field operations to cause compaction."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 4,
        "label": "+4",
        "rationale": "Establishing permanent vegetation will increase biomass production, infiltration and  root establishment."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent cover may increase salt uptake."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 3,
        "label": "+3",
        "rationale": "Increased diversity of live root impacts food and shelter"
      },
      {
        "concern": "Aggregate Instability",
        "score": 4,
        "label": "+4",
        "rationale": "Improved aggregation with perennial root system and organic matter turnover."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Increased water use and infiltration can reduce runoff and decrease ponding."
      },
      {
        "concern": "Drifted Snow",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation can trap snow."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 4,
        "label": "+4",
        "rationale": "Less erosion and runoff reduces transport of nutrients. Permanent cover can take up excess nutrients and convert them to stable organic forms."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 4,
        "label": "+4",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Less erosion and runoff reduces delivery of pathogens."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "Permanent vegetation increases organic matter promoting microbial activity which competes with pathogens."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Less erosion and runoff reduces sediment."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action reduces the need for pesticide use, decreases runoff and erosion, and increases soil organic matter."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "The action reduces the need for pesticide use and increases soil organic matter."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Less runoff reduces transport of soluble salts. Permanent vegetation can use excess water which reduces seepage."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation can take up salts and water reducing the leaching potential of salts."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 4,
        "label": "+4",
        "rationale": "Permanent vegetation reduces wind erosion and generation of fugitive dust."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil.  Reduced use of machinery in permanent vegetation reduces CO2 emissions."
      },
      {
        "concern": "Emissions of Ozone Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Reduced use of machinery in permanent vegetation reduces NOx emissions."
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": 1,
        "label": "+1",
        "rationale": "Reduced use of machinery in permanent vegetation reduces NOx emissions."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of permanent vegetation may provide competition that would slow the spread of noxious plants."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 1,
        "label": "+1",
        "rationale": "Plantings may have a synergistic effect on crop production."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Plants selected are adapted and suited.  Adds diversity to a field."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 4,
        "label": "+4",
        "rationale": "Improved plant diversity, structure and composition, and connectivity."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "Improved structure and composition provides some cover of aquatic habitat."
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "+1",
        "rationale": "Plant species and mixtures adjacent to surface water may provide shade to moderate water temperature."
      }
    ]
  },
  "338": {
    "name": "Prescribed Burning",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Improved plant production and vegetative cover reduces erosion from water."
      },
      {
        "concern": "Wind Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Improved plant production and vegetative cover reduces erosion from wind."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Improved plant production and vegetative cover reduces erosion from water."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Improved plant production and vegetative cover reduces erosion from water."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Improved plant production and vegetative cover decreases runoff and duration to streams."
      },
      {
        "concern": "Subsidence",
        "score": -1,
        "label": "-1",
        "rationale": "Organic soils are susceptible."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Improved plant production and vegetative cover decreases depletion."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": -1,
        "label": "-1",
        "rationale": "Burning mineralizes organic materials."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Improved plant production and vegetative cover reduces runoff."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Increase in plant vigor and uptake of nutrients."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Increase in plant vigor and uptake of nutrients."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Improved plant production and vegetative cover reduces runoff and sediment."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Improved plant production and vegetative cover reduces runoff and sediment."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 2,
        "label": "+2",
        "rationale": "CO2 emissions are decreased with the decreased incidence of wildfire in forest systems.  Increased plant vigor also increases the potential for carbon sequestration."
      },
      {
        "concern": "Objectionable Odor",
        "score": -1,
        "label": "-1",
        "rationale": "Fire increases smoke, particulates, and associated odors."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Undesirable vegetation replaced by desired, site-adapted species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "Growing conditions are altered to enhance health and productivity of the more desirable plants."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Growing conditions are altered to allow more suitable species to grow."
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 5,
        "label": "+5",
        "rationale": "Reduction of fuel loads."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 5,
        "label": "+5",
        "rationale": "Plant and/or site conditions are restored to improve production and quality of desirable forage species."
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": -1,
        "label": "-1",
        "rationale": "Some shrubs and trees which provide shelter are removed from area."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 4,
        "label": "+4",
        "rationale": "Plant and/or site conditions are restored to improve production and quality of desirable forage species"
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 2,
        "label": "+2",
        "rationale": "Reduces energy requirements for wildfire firefighting and pest control."
      }
    ]
  },
  "340": {
    "name": "Cover Crop",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Increased cover during erosive periods will reduce soil detachment by water."
      },
      {
        "concern": "Wind Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Increased cover during erosive periods will reduce soil detachment by wind."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Increased cover during erosive periods will reduce concentrated flow and associated soil detachment."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Increased biomass and roots improve aggregation, which gives better resistance to compaction."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 2,
        "label": "+2",
        "rationale": "More biomass produced will increase organic matter."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 2,
        "label": "+2",
        "rationale": "Live plant roots and diversity of roots improves quality of food, shelter, and cover."
      },
      {
        "concern": "Aggregate Instability",
        "score": 2,
        "label": "+2",
        "rationale": "Live plant roots increase  aggregation physically and through exudates."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Growing plants will increase infiltration and may reduce ponding/flooding."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 2,
        "label": "+2",
        "rationale": "Improves infiltration, soil structure, and winter water use that may otherwise be lost. For dry climates (<20 inches/year); cover crops will compete for main crop's moisture."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 1,
        "label": "+1",
        "rationale": "Improves infiltration"
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action reduces erosion and runoff and transport of nutrients. Cover crops can uptake excess nutrients temporarily removing from a loss pathway."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action utilizes excess nutrients and temporarily holds against leaching, and increases organic matter. The additional organic matter will increase cation exchange capacity which will hold some nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Less erosion and runoff reduces delivery of pathogens."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action increases organic matter promoting microbial activity which competes with pathogens."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation will reduce erosion and transport of sediment."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action reduces runoff and erosion."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action increases/ builds soil organic matter, biological activity, and pesticide uptake."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Ground cover helps reduce wind erosion (covered under Wind ) and generation of fugitive dust."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation removes CO2 from the air and may build soil organic carbon stored in the soil."
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": 1,
        "label": "+1",
        "rationale": "Improved nitrogen cycling may reduce use of ammonium fertilizers."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation is installed and managed to control undesired species, break pest cycles."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Cover crops may add nutrients or recycle nutrients to be available for the cash crop."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 1,
        "label": "+1",
        "rationale": "Interseeded or relay cover crops may improve ecological functions."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 1,
        "label": "+1",
        "rationale": "Cover crops provide food and shelter between commercial crop years."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "Cover crops can reduce nitrogen inputs."
      }
    ]
  },
  "342": {
    "name": "Critical Area Planting",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 5,
        "label": "+5",
        "rationale": "Increased vegetation and cover, and stabilization of erosive conditions   will improve infiltration and decrease soil detachment by water."
      },
      {
        "concern": "Wind Erosion",
        "score": 5,
        "label": "+5",
        "rationale": "An increase in vegetation and cover will protect the soil surface and decrease soil detachment by wind."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 5,
        "label": "+5",
        "rationale": "An increase in vegetation and cover will improve infiltration, protect the soil surface and decrease soil detachment by concentrated flow."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Increased vegetation and cover will decrease erosion and runoff."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 4,
        "label": "+4",
        "rationale": "Increased vegetation and cover will improve stability."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Increased root growth will decrease compaction."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 5,
        "label": "+5",
        "rationale": "Increased  perennial cover and growing vegetation will increase soil organic matter."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 2,
        "label": "+2",
        "rationale": "Diverse species mix improves habitat or reduces degradation"
      },
      {
        "concern": "Aggregate Instability",
        "score": 2,
        "label": "+2",
        "rationale": "Permanent vegetation improves soil aggregate formation."
      },
      {
        "concern": "Drifted Snow",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation may trap wind-blown snow and accumulate water."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation may trap wind-blown snow and accumulate water."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action reduces erosion and sediment-attached nutrient delivery to surface water.  Permanent vegetation will uptake nutrients."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation reduces erosion and sediment delivery."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation stabilizes site and may reduce runoff carrying dissolved pesticides."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 3,
        "label": "+3",
        "rationale": "Permanent cover helps reduce wind erosion and generation of fugitive dust."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil.  Permanent vegetation may not receive nitrogen fertilizer applications reducing nitrous oxide emissions"
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of permanent vegetation may provide competition that would slow the spread of weeds, insects or diseases."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Proper plant selection, nutrient modification, and management improves plant growth and vigor. However, acres are removed from production of the cash crop which offsets some benefit."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Plants selected to restore ecological functions."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "When wildlife is a secondary concern, plant materials may be selected to improve structure and composition available for habitat."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation may require less equipment operations for the land taken out of production.  However, maintenance may offset some benefits."
      }
    ]
  },
  "356": {
    "name": "Dike and Levee",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Reduces overland flow; one main purpose of practice is flood control"
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": -1,
        "label": "-1",
        "rationale": "Potential for higher water depths, velocities in stream or channels"
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "If used for water retention, could result in collection, concentration of salts, chemicals in ponded runoff;  Alternatively, if used for flood prevention, could results in protection from salt, chemical concentrations"
      },
      {
        "concern": "Ponding and Flooding",
        "score": 4,
        "label": "+4",
        "rationale": "Water is maintained within a channel (levee) a prevents flooding.  Practice purpose directly addresses flood control. Consideration of 'worsening' conditions in impoundment scenario."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": -1,
        "label": "-1",
        "rationale": "Seepage may increase due to temporary storage behind the dikes."
      },
      {
        "concern": "Seeps",
        "score": -1,
        "label": "-1",
        "rationale": "Seepage may increase due to temporary storage behind the dikes."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Dikes used to manage water levels within wetlands areas can create ponded areas where water is retained on the surface."
      },
      {
        "concern": "Groundwater Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Dikes used to manage water levels within wetlands areas can create ponded areas where water is retained on the surface and potentially infiltrated into the groundwater."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": -1,
        "label": "-1",
        "rationale": "Overland flows blocked by dikes from entering surface water can create a situation where water is infiltrated into the ground."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Dikes can block pollutants and nutrients from being transported into surface water by holding back overland flows."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action traps pesticide losses before entering surface waters."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action could create a sink of trapped runoff to infiltrate to groundwater but will likely reduce risk of pesticide loss and allow more time for photolysis and sorption to potentially reduce concentrations."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Dike provides barrier to water flows transporting salts directly into/out of stream/channels"
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": -1,
        "label": "-1",
        "rationale": "Overland flows blocked by dikes from entering surface water can  create a situation where water infiltration transports salts into the groundwater."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 1,
        "label": "+1",
        "rationale": "Dikes can create wetland conditions and enhance habitat and ecosystem."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": -1,
        "label": "-1",
        "rationale": "Restricting floodplains eliminates refuge habitat for stream and river-dwelling wildlife species;  could case aquatic habitats to be fragmented."
      }
    ]
  },
  "362": {
    "name": "Diversion",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "A channel across the slope reduces the slope length and the opportunity for runoff water to detach soil particles."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "A channel constructed across the slope intercepts surface flow and decreases soil detachment by water."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Overland flow is diverted from gully."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Reduces overland flow to stream."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 5,
        "label": "+5",
        "rationale": "Diversions are design, installed to redirect runoff flows from sensitive areas and prevent flooding, ponding conditions."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "Intercepts shallow subsurface flows."
      },
      {
        "concern": "Seeps",
        "score": -1,
        "label": "-1",
        "rationale": "Seepage may increase due to temporary storage behind the diversion."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 2,
        "label": "+2",
        "rationale": "May collect or direct water for water-spreading or water-harvesting systems."
      },
      {
        "concern": "Surface Water Depletion",
        "score": -1,
        "label": "-1",
        "rationale": "Increases opportunity time for infiltration"
      },
      {
        "concern": "Groundwater Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Increases opportunity time for infiltration"
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 2,
        "label": "+2",
        "rationale": "May help capture and reuse runoff."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "The action diverts surface water away from feedlots and reduces BOD5, Total Phosphorous, and Total Nitrogen loading to receiving surface waters."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action increases infiltration which may provide transport for nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Enables better runoff management"
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Diversions collect and slow run-off to a non-erosive velocity."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action diverts water from the pesticide application site."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action diverts water from the pesticide application site."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Controlled runoff reduces erosion and heavy metals attached to associated sediment."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action diverts surface water away from feedlots and reduces salt concentrations in receiving surface water"
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Water is managed to optimize moisture requirements for plants."
      }
    ]
  },
  "378": {
    "name": "Pond",
    "unit": "no",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Stabilization of the gully due to the embankment."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Reduced peak flows downstream from impoundment."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": -1,
        "label": "-1",
        "rationale": "Concentrates salts and chemicals in one location where build up over time can occur."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 2,
        "label": "+2",
        "rationale": "Runoff and peak flows reduced."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": -1,
        "label": "-1",
        "rationale": "Seepage from ponded water."
      },
      {
        "concern": "Seeps",
        "score": -2,
        "label": "-2",
        "rationale": "Possible seepage from ponding of water."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 2,
        "label": "+2",
        "rationale": "Provides permanent water storage."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 2,
        "label": "+2",
        "rationale": "The retention of water improves the accessibility of surface water."
      },
      {
        "concern": "Groundwater Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "The retention of water can help recharge ground water depending on the geology below the reservoir."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 2,
        "label": "+2",
        "rationale": "Provides permanent water storage for irrigation."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action impounds water reducing the delivery of nutrients to surface water downstream."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": -1,
        "label": "-1",
        "rationale": "Nutrients impounded could contaminate groundwater."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "Can concentrate nutrients in runoff from terrestrial animal waste, decaying vegetation, or other sources"
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Suspended sediments are trapped and settle out of water column."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 1,
        "label": "+1",
        "rationale": "Aquatic vegetation is managed to maintain the desired riparian and aquatic plant communities and control undesired species"
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Available water to facilitate grazing management improves growth and vigor of plants."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 1,
        "label": "+1",
        "rationale": "Aquatic vegetation is managed to maintain the desired riparian and aquatic plant communities and control undesired species"
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 5,
        "label": "+5",
        "rationale": "Ponds provide stock water."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 4,
        "label": "+4",
        "rationale": "Ponds provide water for wildlife; entrapment, especially of fish and salamanders."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 5,
        "label": "+5",
        "rationale": "Ponds provide water for wildlife; entrapment, especially of fish and salamanders."
      },
      {
        "concern": "Elevated water temperature",
        "score": -1,
        "label": "-1",
        "rationale": "Water released from impoundments may be warmer than receiving waters, depending on site conditions."
      }
    ]
  },
  "380": {
    "name": "Windbreak/Shelterbelt Establishment",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Pasture",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation planted across the slope and surface litter reduces erosive water energy."
      },
      {
        "concern": "Wind Erosion",
        "score": 5,
        "label": "+5",
        "rationale": "Tall vegetation creates a wind shadow, reduces erosive wind velocities and provides a stable area which stops saltating particles."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation across the slope reduces erosive energy of concentrated flows."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Root penetration and organic matter helps restore soil structure."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 4,
        "label": "+4",
        "rationale": "Increased vegetative matter and its breakdown increases soil organic matter."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Most woody species take up limited quantities of salts."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 5,
        "label": "+5",
        "rationale": "Root turnover and litter/detritus increases organic matter, and microclimate conditions favor organism habitat."
      },
      {
        "concern": "Aggregate Instability",
        "score": 4,
        "label": "+4",
        "rationale": "Tree roots physically hold soils; organic matter inputs improve soil stability."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "One purpose of practice is to address ponding and flooding caused by improper snow distribution.  Trees and shrubs will increase infiltration but, conversely, may also restrict flood water movement from the site"
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "Plants uptake excess water."
      },
      {
        "concern": "Seeps",
        "score": 2,
        "label": "+2",
        "rationale": "Plants uptake excess water."
      },
      {
        "concern": "Drifted Snow",
        "score": 5,
        "label": "+5",
        "rationale": "Snow is captured within and down wind of tree/shrub rows."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 3,
        "label": "+3",
        "rationale": "Sheltering effect of windbreak reduces evapotranspiration allowing more efficient use of available water."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 3,
        "label": "+3",
        "rationale": "Sheltering effect of windbreak reduces evaporation & creates a microclimate that allows more efficient use of available water."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 1,
        "label": "+1",
        "rationale": "Tall vegetation reduces wind speeds and evapotranspiration allowing more efficient use of available water."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent woody vegetation will utilize nutrients and filter suspended organic material from runoff."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation across the slope traps sediment preventing it from being deposited elsewhere."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "The action reduces soil erosion from wind and may intercept pesticide drift."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action reduces wind erosion, reducing transport of heavy metals attached to particulates. Some plants may take up heavy metals.."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 4,
        "label": "+4",
        "rationale": "Windbreaks can be very effective in reducing particulate emissions associated with wind erosion.  They are also effective in filtering particulate matter and ammonia from the air."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil. May be designed to reduce energy use that will typically reduce GHG emissions."
      },
      {
        "concern": "Objectionable Odor",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation will reduce wind movement and intercept VOCs, fine particulates, and fugitive dust.  Trees increase air turbulence and mixing, diluting odors"
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": 3,
        "label": "+3",
        "rationale": "Windbreaks have proven ability to capture ammonia"
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 1,
        "label": "+1",
        "rationale": "Plants selected are adapted and suited."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 1,
        "label": "+1",
        "rationale": "The quality and quantity of feed and forage plants is enhanced by improving the microclimate."
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": 5,
        "label": "+5",
        "rationale": "Tall vegetation provides shelter."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 3,
        "label": "+3",
        "rationale": "Improved plant diversity and quality and quantity of vegetation provides food, cover, and shelter for wildlife."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 4,
        "label": "+4",
        "rationale": "Trees and shrubs intercept precipitation and provide infiltration sites to reduce runoff, and windbreaks reduce inputs of airborne dust and contaminants; this improves water quality and aquatic habitat."
      },
      {
        "concern": "Energy Efficiency of Equipment and Facilities",
        "score": 3,
        "label": "+3",
        "rationale": "Reduces heating and cooling around farmsteads. May reduce energy use for pumping"
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "Less water stress on crops. Convert land use from more to less intensive operations."
      }
    ]
  },
  "382": {
    "name": "Fence",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Increases facilitation of grazing management"
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Barriers reduce the excessive disturbance of soil and vegetation by facilitating the effective control of timing, frequency, duration and intensity of use of an area by animals or people. This promotes vegetative growth and streambank stabilization."
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "+1",
        "rationale": "Increase facilitation of grazing management"
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "+1",
        "rationale": "Increase facilitation of grazing management"
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "+1",
        "rationale": "Increase facilitation of grazing management"
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Control access of animals and/or people to surface water."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Control of animals facilitates grazing management enhancing health and vigor of desired plant communities."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 2,
        "label": "+2",
        "rationale": "Control of animals facilitates grazing management which encourages growth of plants that are adapted and suitable for the site."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 3,
        "label": "+3",
        "rationale": "Control of animals influences vigor and health of vegetation."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "Controlling movement of animals provides plant rest which provides aquatic and riparian habitat for wildlife or invertebrates."
      }
    ]
  },
  "384": {
    "name": "Woody Residue Treatment",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Some slash is disposed of and the remainder redistributed to control erosion."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Some slash is disposed of and the remainder redistributed to control erosion."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Some slash is disposed of and the remainder redistributed to control erosion."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Some slash is disposed of and the remainder redistributed to control erosion and initiation of head-cutting."
      },
      {
        "concern": "Compaction",
        "score": -2,
        "label": "-2",
        "rationale": "Use of heavy equipment compacts soil."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": -1,
        "label": "-1",
        "rationale": "Some slash is disposed of and the remainder redistributed close to the ground or incorporated to facilitate decomposition."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "+1",
        "rationale": "Practice is +/- depending on type of treatment. Organic matter inputs may increase, or wood may be removed & temporarily impact organisms but improve habitat in the longer term by reducing fire risk."
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "+1",
        "rationale": "Practice is +/- depending on type of treatment. Organic matter inputs may increase, or wood may be removed & temporarily impact stability but improve it in the longer term by reducing fire risk."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 1,
        "label": "+1",
        "rationale": "Woody debris may be redistributed close to the ground to serve as mulch."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Woody debris redistributed close to the ground functions like mulch and conserves moisture."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Distribution of residual slash reduces sediment delivery."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 2,
        "label": "+2",
        "rationale": "Short-term emissions from equipment and dust add particulate matter to the air; however, this effect may be somewhat offset by reduced incidence of wildfire and use of alternatives to burning (although burning continues to be used on some sites)."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Risk of wildfire and release of CO2 is diminished and decomposition of residual slash eventually becomes SOM."
      },
      {
        "concern": "Emissions of Ozone Precursors",
        "score": 2,
        "label": "+2",
        "rationale": "There is a reduction of ozone precursors through reduced incidence of wildfire."
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": 2,
        "label": "+2",
        "rationale": "There is a reduction of NOx through reduced incidence of wildfire and implementation of alternatives to burning."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 3,
        "label": "+3",
        "rationale": "Site conditions are managed to minimize undesired vegetation."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "Site is altered to allow more suitable species to grow resulting in increased productivity, improved health and vigor."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 1,
        "label": "+1",
        "rationale": "Site is altered to allow establishment or planting of more suited and desired species."
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 3,
        "label": "+3",
        "rationale": "Activities reduce fuel load buildup."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 3,
        "label": "+3",
        "rationale": "Removal of slash increases forage access."
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": 1,
        "label": "+1",
        "rationale": "Removing woody residue facilitates movement of livestock within stand."
      }
    ]
  },
  "386": {
    "name": "Field Border",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Pasture",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Permanent vegetation planted across the slope reduces erosive water energy."
      },
      {
        "concern": "Wind Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Stiff-stemmed, permanent vegetation traps saltating particles. More roughened surface slows wind velocities."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation across the slope reduces erosive energy of concentrated flows where they exit the field. Field borders establishment eliminates ephemeral gullies.  However up slope field conditions left untreated may impair the field border trapping functions."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Increased vegetation can reduce concentrated runoff flowing over streambanks."
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "+1",
        "rationale": "Root penetration and organic matter helps restore soil structure."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 4,
        "label": "+4",
        "rationale": "Permanent cover and lack of soil disturbance reduces decomposition of soil organic materials such as roots and allows accumulation."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 2,
        "label": "+2",
        "rationale": "Permanent vegetation provides food and cover for soil organisms. However, field borders may be subject to equipment traffic and disturbance."
      },
      {
        "concern": "Aggregate Instability",
        "score": 3,
        "label": "+3",
        "rationale": "Permanent vegetation improves soil aggregate formation."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will increase infiltration."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will take up available nutrients and function as edge of field filter of dissolved nutrients."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will take up available nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Less erosion and runoff reduces delivery of pathogens. More moist environment in permanent vegetation may slow pathogen mortality, however."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation protects soil surface and traps sediment when downslope of a contributing area; otherwise secondary purpose."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action reduces runoff and erosion.  Also, the borders may attract beneficial insects or trap insect pests, reducing the need for pesticide applications."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation around the field edge reduces particulate emissions from vehicle traffic and tillage in the border area."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": 1,
        "label": "+1",
        "rationale": "Decreased annual inputs of fertilizer."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 1,
        "label": "+1",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 1,
        "label": "+1",
        "rationale": "Plants selected are adapted and suited."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation provides food and cover.  Controlled or limited traffic can improve cover conditions."
      }
    ]
  },
  "393": {
    "name": "Filter Strip",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation removes contaminants however upland contributing area must be treated so that sheet flow is uniform when entering the filter strip.  This is an edge of field trapping practice for sediment and dissolved contaminants."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Stiff-stemmed, permanent vegetation traps saltating particles. More roughened surface slows wind velocities."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation across the slope reduces erosive energy of concentrated flows where they exit the field if filter strips are placed across slopes, but they are supposed to be located downslope from contributing area."
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "+1",
        "rationale": "Root penetration and organic matter helps restore soil structure with in the footprint of the filter strip"
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent cover and lack of soil disturbance reduces decomposition of soil organic materials such as roots and allows accumulation only under the foot print of the filter strip."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "+1",
        "rationale": "Plant materials provide food and cover for soil organisms. Depends on the extent of filter strip applied."
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "+1",
        "rationale": "Reduced traffic on filter strip reduces compaction and shear stress and is captured under Compaction.  However, plant roots improve aggregate formation."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 4,
        "label": "+4",
        "rationale": "Solid organics and sediment-attached nutrients are filtered out. Soluble nutrients infiltrate the soil and may be taken up by plants or utilized by soil organisms."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will take up available nutrients and increase organic matter. The increased organic matter will increase cation exchange capacity which will hold nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Filter strips capture and delay pathogen movement, but mortality may also be delayed because vegetative cover may protect pathogens from desiccation."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action captures and delays pathogen movement, but pathogen mortality may also be delayed because vegetative cover may protect pathogens from desiccation."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 5,
        "label": "+5",
        "rationale": "Vegetation protects soil surface and traps sediment, nutrients and other materials."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action reduces runoff and traps adsorbed pesticides.  Also, the strips may attract beneficial insects or trap insect pests, reducing the need for pesticide applications."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Runoff containing heavy metals is slowed, trapping  into the soil where metals are often tied up. Some plants can take up heavy metals.  Dissolved contaminant removal is dependent on the filter strip width designed for the contributing area."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action slows runoff, which may increase water infiltration, reducing the potential for transport of salts to surface water."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action will result in increased uptake by salt tolerant plants if selected for a saline site."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Areas converted to permanent vegetation reduce the area susceptible to wind erosion and tillage."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 1,
        "label": "+1",
        "rationale": "Filter strips can be managed as wildlife friendly when wildlife is a secondary concern."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "Suspended sediments and suspended or dissolved contaminants delivery to surface water is reduced which is fully captured under Sediment.  However, being at or near edge of field and trapping sediment may improve habitat."
      }
    ]
  },
  "394": {
    "name": "Firebreak",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "A strip with bare soil or reduction in vegetative cover and surface litter has potential for increases in erosive water energy."
      },
      {
        "concern": "Wind Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "A strip with bare soil or reduction in vegetative cover and surface litter has potential for increased exposure of the soil surface to erosive wind energy."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "A strip with bare soil or reduction in vegetative cover and surface litter has potential for increases in erosive water energy."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "A strip with bare soil or reduction in vegetative cover and surface litter has potential for increases in erosive water energy."
      },
      {
        "concern": "Compaction",
        "score": -2,
        "label": "-2",
        "rationale": "Equipment used to maintain minimum vegetation can compact forest soils."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": -2,
        "label": "-2",
        "rationale": "Nutrient cycling is halted on strips left unvegetated."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": -2,
        "label": "-2",
        "rationale": "A strip with bare soil or reduction in vegetative cover and surface litter has potential to decrease organism habitat"
      },
      {
        "concern": "Aggregate Instability",
        "score": -2,
        "label": "-2",
        "rationale": "A strip with bare soil or reduction in vegetative cover and surface litter has potential to increase soil instability"
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "A strip with bare soil or reduced vegetative cover and surface litter has potential for increases in erosive water energy that may transport additional sediments to surface waters."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "There is a minimal reduction of particulate matter through reduced incidence of wildfire."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "There is a decrease in CO2 emissions from reduced incidence of wildfire."
      },
      {
        "concern": "Emissions of Ozone Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "There is a minimal reduction of ozone precursors through reduced incidence of wildfire."
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": 1,
        "label": "+1",
        "rationale": "There is a minimal reduction of NOx through reduced incidence of wildfire."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": -1,
        "label": "-1",
        "rationale": "Undesired species can colonize areas left bare."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 3,
        "label": "+3",
        "rationale": "Plant productivity and health are improved through reduced incidence of wildfire."
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 5,
        "label": "+5",
        "rationale": "Fuel loadings are isolated and wildfire risk is reduced."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 1,
        "label": "+1",
        "rationale": "Fire protection benefits wildlife"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "Fire protection helps maintain quality of water sources, and maintain vegetation for soil protection, interception, and filtration associated with precipitation."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "The incidence of wildfire is reduced, and energy use associated with fighting wildfire is also reduced."
      }
    ]
  },
  "410": {
    "name": "Grade Stabilization Structure",
    "unit": "no",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "The action stabilizes channel to prevent further erosion."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 2,
        "label": "+2",
        "rationale": "The action stabilizes channel to prevent further erosion"
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 2,
        "label": "+2",
        "rationale": "Grade stabilization structures deceases downstream erosion which ultimately increases the soil organism habitat."
      },
      {
        "concern": "Aggregate Instability",
        "score": 2,
        "label": "+2",
        "rationale": "Grade stabilization structures deceases downstream erosion which ultimately increases the soil organism habitat."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 2,
        "label": "+2",
        "rationale": "Slight potential to temporarily pond storm flows when routing through outlet structure(s)."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Channel is stabilized and protected from excessive erosion."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 1,
        "label": "+1",
        "rationale": "Soil/plant moisture relationships are improved near and on channel banks for species diversity and plant growth."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "Soil/plant moisture relationships are improved near and on channel banks for species diversity and plant growth.  Structures will not inhibit fish passage."
      }
    ]
  },
  "430": {
    "name": "Irrigation Pipeline",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Pipe can act as a collection and transport for water to prevent erosion."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 1,
        "label": "+1",
        "rationale": "Pipeline can collect and convey excessive subsurface water to suitable outlet."
      },
      {
        "concern": "Seeps",
        "score": 1,
        "label": "+1",
        "rationale": "Pipeline can collect and convey excessive seepage to suitable outlet."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 3,
        "label": "+3",
        "rationale": "Pipe will convey water and make it possible to use more efficiently."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Utilizing pipelines for water delivery reduces the delivery of sediment-attached nutrients to surface water."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Pipeline eliminates surface water flow reducing contaminated water runoff."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action eliminates seepage losses from canals, which reduces the potential for movement of pathogens to groundwater."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Pipeline eliminates surface water flow reducing contaminated water runoff."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action eliminates seepage losses from canals, which reduces the potential for movement of heavy metals to groundwater."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Pipeline eliminates surface flow that could pick up salts from an unlined ditch.  The pipeline also eliminates evaporation, which can concentrate salts in irrigation water."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "The action eliminates seepage from earth canals which can move soluble salts to the ground water."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 2,
        "label": "+2",
        "rationale": "May be designed to reduce energy use that will typically reduce GHG emissions."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Increased water availability and access enhances plant growth, health and vigor."
      },
      {
        "concern": "Energy Efficiency of Equipment and Facilities",
        "score": 3,
        "label": "+3",
        "rationale": "Properly sizing pipe to reduce friction losses, will result in reduced energy use for pumping. Pipeline can be used to eliminate pumping of water and powering center pivot equipment."
      }
    ]
  },
  "441": {
    "name": "Irrigation System, Microirrigation",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Improved irrigation allows the limited leaching of salt below the root zone."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 2,
        "label": "+2",
        "rationale": "More uniform applications reduces ponding and excessive tailwater runoff."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "A more uniform and efficient irrigation prevents losses to deep percolation."
      },
      {
        "concern": "Seeps",
        "score": 2,
        "label": "+2",
        "rationale": "Small irrigation applications and improved uniformity reduces seepage."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 4,
        "label": "+4",
        "rationale": "Water is applied more efficiently and uniformly."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Efficient and uniform irrigation reduces the potential for transport of dissolved nutrient to surface water."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "The action improves water use efficiency resulting in decreased deep percolation."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Efficient and uniform irrigation reduces transport to surface water"
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Uniform water application reduces the potential for deep percolation."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Installation of irrigation system limits or eliminates surface erosion and resulting sedimentation."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Efficient and uniform irrigation reduces runoff and erosion."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "Efficient and uniform irrigation reduces deep percolation."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Efficient and uniform irrigation reduces transport to surface water."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Uniform water application reduces the potential for deep percolation."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "Efficient and uniform irrigation reduces soluble contaminant transport to ground water.  Magnitude of effect depends on previous irrigation method."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Increased production from irrigation lowers the soil wind erodibility group by one class."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Increased vegetative growth from irrigation can improve carbon sequestration in a reduced tillage system. May be designed to reduce energy use that will typically reduce GHG emissions."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 1,
        "label": "+1",
        "rationale": "Improved irrigation efficiency improves crop health and vigor which decreases weed competition."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Increased water availability and managed application enhances plant growth, health and vigor."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 4,
        "label": "+4",
        "rationale": "Production will be improved with uniform and consistent application of water."
      },
      {
        "concern": "Energy Efficiency of Equipment and Facilities",
        "score": 3,
        "label": "+3",
        "rationale": "Requires less water and lower pressure pumping. Substantially reduces water needs because being applied directly to plant roots."
      }
    ]
  },
  "472": {
    "name": "Access Control",
    "unit": "ac",
    "landUses": [],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Excluding animals, people and vehicles reduces disturbance of soil and vegetation."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people and vehicles reduces disturbance of soil and vegetation."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Excluding animals, people and vehicles reduces disturbance of soil and vegetation."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Excluding animals, people and vehicles reduces disturbance of soil and vegetation."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 5,
        "label": "+5",
        "rationale": "Excluding animals, people and vehicles reduces disturbance of soil and vegetation."
      },
      {
        "concern": "Compaction",
        "score": 4,
        "label": "+4",
        "rationale": "Excluding animals, people and vehicles lessens compactive forces on soil."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people and vehicles help maintain conditions of soil and vegetation."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people and vehicles reduces disturbance of soil and vegetation."
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people and vehicles reduces disturbance of soil and vegetation."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people and vehicles can improve vigor and health of vegetation and improve soil structure which can increase retardance of water flows. Also, exclusion structures can trap debris further retarding flows."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "Excluding animals, people and vehicles influences vigor and health of vegetation which in turn can influence water uptake."
      },
      {
        "concern": "Seeps",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people and vehicles influences vigor and health of vegetation which in turn can influence water uptake and infiltration."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 3,
        "label": "+3",
        "rationale": "Excluding animals, people and vehicles influences vegetation vigor and soil structure which can help optimize water use."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people and vehicles influences vigor and health of vegetation and soil condition reducing runoff when applied with other management practices."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people, and vehicles influences vegetation vigor and soil structure which can accelerate use and breakdown of nutrients/organics."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people and vehicles influences vigor and health of vegetation and soil condition which in turn can influence water uptake and infiltration to reduce runoff and increase mortality of pathogens."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals and people lessens pathogen production in sensitive areas."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Excluding animals, people and vehicles influences vigor and health of vegetation and soil condition reducing sediment supply to surface waters when applied with other management practices."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people and vehicles influences vigor and health of vegetation and soil conditions which retain pesticides when applied with other management practices."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people and vehicles improves vigor and health of vegetation and soil condition, which influences water uptake and infiltration to reduce runoff. Reducing vehicles eliminates heavy metals from brakes and fuel."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding animals, people, and vehicles influences vegetation vigor and soil structure which can accelerate attenuation of heavy metals."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 2,
        "label": "+2",
        "rationale": "Excluding vehicles influences vegetation health and vigor, resulting in improved ground cover and reducing the generation of particulates."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding vehicles influences vegetation health and vigor, resulting in more removal of CO2 from the air.  Excluding vehicles also reduces engine emissions from the area."
      },
      {
        "concern": "Emissions of Ozone Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Excluding vehicles reduces engine emissions from the area."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 5,
        "label": "+5",
        "rationale": "Excluding animals, people and vehicles influences vigor and health of desirable vegetation thereby reducing threat of noxious and invasive plants when applied with other conservation practices."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 3,
        "label": "+3",
        "rationale": "Excluding animals, people, and vehicles when applied with other conservation practices maintains and enhances health and vigor of desired plant communities."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Excluding access encourages natural revegetation and aids in establishment of seeded or planted species."
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 3,
        "label": "+3",
        "rationale": "Excluding people and vehicles from high hazard areas reduces the risk of fire starts."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 4,
        "label": "+4",
        "rationale": "Excluding animals, people and vehicles influences vigor and health of vegetation and improves habitat for certain wildlife species."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 3,
        "label": "+3",
        "rationale": "Excluding livestock, people and vehicles protects available water sources."
      },
      {
        "concern": "Elevated water temperature",
        "score": 3,
        "label": "+3",
        "rationale": "Excluding animals, people and vehicles influences vigor, health, and availability of riparian vegetation which can shade associated surface waters."
      }
    ]
  },
  "484": {
    "name": "Mulching",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Soil cover reduces erosion from water."
      },
      {
        "concern": "Wind Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Soil cover reduces erosion from wind."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Mulch prevents water channel development and reduces bank erosion."
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "+1",
        "rationale": "Mulch can buffer the impact of traffic compaction."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Reduced evaporation may reduce salt build-up. Added organic matter will buffer salts."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "+1",
        "rationale": "Mulch buffers soil habitat from temperature changes. Provides food and cover only at the interface. Plastic mulch does not provide food."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 4,
        "label": "+4",
        "rationale": "Increases infiltration and decreases evaporation resulting in more available water.  Major purpose of mulching is to improve moisture management."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 3,
        "label": "+3",
        "rationale": "Mulch at nearly full coverage can: Increase infiltration and decrease evaporation resulting in more available water."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Decreased evapo-transpiration reduces the movement of salts in the root zone"
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 4,
        "label": "+4",
        "rationale": "Mulches can stabilize the soil surface, reducing the generation of particulate matter."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Applying natural mulch materials can reduce GHG emissions"
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 1,
        "label": "+1",
        "rationale": "Mulching materials improve growing conditions contributing to increased plant health and vigor."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 1,
        "label": "+1",
        "rationale": "May provide food and cover for invertebrates."
      }
    ]
  },
  "490": {
    "name": "Tree/Shrub Site Preparation",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "An area with disturbed soil or reduction in vegetative cover and surface litter has potential for increases in erosive water energy."
      },
      {
        "concern": "Wind Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "An area with bare soil or reduction in vegetative cover and surface litter has potential for increased exposure of the soil surface to erosive wind energy."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": -2,
        "label": "-2",
        "rationale": "An area with disturbed soil or reduction in vegetative cover and surface litter has potential for increases in erosive water energy."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "An area with disturbed soil or reduction in vegetative cover and surface litter has potential for increases in erosive water energy."
      },
      {
        "concern": "Compaction",
        "score": -1,
        "label": "-1",
        "rationale": "Use of heavy equipment compacts soil."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": -2,
        "label": "-2",
        "rationale": "Removal of vegetation and litter from a site removes organic material that could have become soil organic matter."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": -1,
        "label": "-1",
        "rationale": "Practice is +/-. Temporary site conditions may lead to reduced organism habitat, but improve it in the longer term by facilitating tree/shrub establishment."
      },
      {
        "concern": "Aggregate Instability",
        "score": -1,
        "label": "-1",
        "rationale": "Practice is +/-. Temporary site conditions may lead to reduced soil stability, but improve it in the longer term by facilitating tree/shrub establishment."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Involves the management, control of runoff and water table to promote woody plant and vegetative establishment"
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 2,
        "label": "+2",
        "rationale": "Mechanical disturbance of soil surface increases infiltration rate and soil moisture retention."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "Soil disturbance increases erosion from the site."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "Herbicides, if used, could reach surface water."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": -1,
        "label": "-1",
        "rationale": "Herbicides, if used, could reach groundwater."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 5,
        "label": "+5",
        "rationale": "Site conditions are managed to minimize undesired vegetation."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "Site is altered to allow more suitable species to grow resulting in increased productivity, improved health and vigor."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 5,
        "label": "+5",
        "rationale": "Site is altered to allow more suited and desired species to grow."
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 3,
        "label": "+3",
        "rationale": "Activities reduce fuel load buildup."
      }
    ]
  },
  "512": {
    "name": "Pasture and Hay Planting",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Pasture"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of adapted species  increases vegetative cover and reduces erosion potential."
      },
      {
        "concern": "Wind Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of adapted species  increases vegetative cover and reduces erosion potential."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Establishment of adapted species increases vegetative cover and reduces erosion potential."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "There will be an increase of vegetative cover and reduced runoff in the watershed."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Increase of cover along banks will slow water hitting banks and reduce erosion potential."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "There will be enhanced biomass production, root development, litter accumulation, increased biological activity, and/or reduced tillage if associated with change in land use."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 4,
        "label": "+4",
        "rationale": "There will be enhanced biomass production, root development, litter accumulation, increased biological activity, and/or reduced tillage if associated with change in land use."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 4,
        "label": "+4",
        "rationale": "Perennial living plants and roots provide habitat and food for soil organisms"
      },
      {
        "concern": "Aggregate Instability",
        "score": 4,
        "label": "+4",
        "rationale": "Perennial living plants and roots provide habitat and food for soil organisms"
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "There will be an increase in cover and infiltration, reducing runoff and overland flow."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will uptake excess nutrients"
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Increase of permanent vegetation root systems and increased biological activity will uptake more nutrients"
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The improved vegetative cover and increased soil microbiological activity will reduce movement of pathogens."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation root systems and increased biological activity will uptake more nutrients."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "There will be improved vegetative cover with a reduction of runoff and sedimentation."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The plant species selected will decrease runoff and erosion."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "Permanent vegetation root systems and increased biological activity will uptake more pesticides and there will be less pesticides needed to be applied due to healthy desirable stand."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Increased uptake by some pasture plants and reduced erosion and runoff  may reduce off-site movement of heavy metals attached to sediment."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation root systems and increased biological activity will uptake more pollutants."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Dense vegetation will increase infiltration and reduce runoff.  Planting of  species in recharge areas may reduce movement of salts to seep areas and surface waters."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "There will be an increase in plant uptake when adapted plant species are used.  There is the slight potential for leaching of salt into ground water because of increased infiltration."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 3,
        "label": "+3",
        "rationale": "Establishing permanent vegetation reduces the potential for generation of particulates by wind erosion."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil.  Also, use of biomass as an alternative energy source can greatly reduce the use of (and emissions of CO2 from) fossil fuels."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Planting of permanent desirable species will dimmish competition from plant pests."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "+4",
        "rationale": "Plants are selected based on site adaptability."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Plants selected are adapted and suited."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 5,
        "label": "+5",
        "rationale": "Plant species will be selected that accommodate seasonal livestock production and nutritional needs."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "Plant species are selected that are well-adapted and compatible to the site providing habitat for terrestrial wildlife and invertebrates."
      }
    ]
  },
  "516": {
    "name": "Livestock Pipeline",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 2,
        "label": "+2",
        "rationale": "May be designed to reduce energy use that will typically reduce GHG emissions."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Available water to facilitate grazing management improves growth and vigor of plants."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 5,
        "label": "+5",
        "rationale": "Pipeline facilitates the distribution of water to livestock."
      },
      {
        "concern": "Energy Efficiency of Equipment and Facilities",
        "score": 3,
        "label": "+3",
        "rationale": "Properly sizing pipe to reduce friction losses, will result in reduced energy use for pumping."
      }
    ]
  },
  "520": {
    "name": "Pond Sealing or Lining, Compacted Soil Treatment",
    "unit": "no",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Lining decreases contamination immediately below the pond, but salts often used as dispersants can migrate below the pond."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Pond sealing provides benefit of increased runoff storage"
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "Reduced seepage from the pond will result in less contribution to the ground water, particularly in the immediate area of the pond."
      },
      {
        "concern": "Seeps",
        "score": 1,
        "label": "+1",
        "rationale": "Reduction in seepage due to less water seeping from ponds."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 2,
        "label": "+2",
        "rationale": "Retention of water in pond will allow more optimal use of water."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 2,
        "label": "+2",
        "rationale": "Retention of water in pond will allow more optimal use of water."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Liners reduce or prevent seepage losses from waste storage ponds, reducing the delivery of nutrients to surface water."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "Liner will retain a substantial amount of contaminants in the pond.  The magnitude of the effect will depend on the integrity of the pond before lining."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "The action limits seepage to prevent leaching of pathogens from the pond."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action limits seepage to prevent leaching of heavy metals from the pond."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 3,
        "label": "+3",
        "rationale": "The action prevents contaminants in the pond from moving below the pond to the groundwater."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 1,
        "label": "+1",
        "rationale": "Available water to facilitate grazing management improves growth and vigor of plants."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 4,
        "label": "+4",
        "rationale": "Lining will prolong availability of water for livestock."
      }
    ]
  },
  "521": {
    "name": "Pond Sealing or Lining, Geomembrane or Geosynthetic Clay Liner",
    "unit": "no",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Lining decreases contamination immediately below the pond."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Pond sealing provides benefit of increased runoff storage"
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "Reduced seepage from the pond will result in less contribution to the ground water, particularly in the immediate area of the pond."
      },
      {
        "concern": "Seeps",
        "score": 1,
        "label": "+1",
        "rationale": "Reduction in seepage due to less water seeping from ponds."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 2,
        "label": "+2",
        "rationale": "Retention of water in pond will allow more optimal use of water."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 2,
        "label": "+2",
        "rationale": "Retention of water in pond will allow more optimal use of water."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Liners reduce or prevent seepage losses from waste storage ponds, reducing the delivery of nutrients to surface water."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "The action will retain a substantial amount of contaminants in the pond.  The magnitude of the effect will depend on the integrity of the pond before lining."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "The action limits seepage to prevent leaching of pathogens from the pond."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action limits seepage to prevent leaching of heavy metals from the pond."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 3,
        "label": "+3",
        "rationale": "The action prevents contaminants in the pond from moving below the pond to the groundwater."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 1,
        "label": "+1",
        "rationale": "Available water to facilitate grazing management improves growth and vigor of plants."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 4,
        "label": "+4",
        "rationale": "Lining will prolong availability of water for livestock."
      }
    ]
  },
  "528": {
    "name": "Prescribed Grazing",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Improving the health and vigor of plant communities will maintain and increase vegetative cover and decrease erosion by water"
      },
      {
        "concern": "Wind Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Improving the health and vigor of plant communities will increase vegetative cover and decrease erosion by wind."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 3,
        "label": "+3",
        "rationale": "Improving the vigor of plant communities will speed vegetative recovery when episodic storms cause erosion."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Enhanced vegetation cover limits the speed of concentrated flow."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 3,
        "label": "+3",
        "rationale": "Enhancement of protective riparian vegetation."
      },
      {
        "concern": "Compaction",
        "score": 3,
        "label": "+3",
        "rationale": "Improved vegetation, deep-roots and organic matter reduce soil bulk density over time. Intensive grazing may increase it briefly."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 4,
        "label": "+4",
        "rationale": "There will be an increase in vegetative cover, deeper root systems, increased soil organic material and biological activity, and improved nutrient cycling."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 2,
        "label": "+2",
        "rationale": "Bare Ground is covered by increased litter and plant bases. Cover reduces evaporative salt accumulation."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetative cover improved or maintained increasing root growth, organic matter, as well as potential reduction in compaction provides a healthy soil biological community and habitat for soil organisms"
      },
      {
        "concern": "Aggregate Instability",
        "score": 3,
        "label": "+3",
        "rationale": "Improving the health and vigor of plant communities by moving animals will increase vegetative cover, organic matter, and soil biology improving aggregate stability"
      },
      {
        "concern": "Ponding and Flooding",
        "score": 2,
        "label": "+2",
        "rationale": "Runoff will be reduced and infiltration increased due to improved vegetative cover and soil health"
      },
      {
        "concern": "Seeps",
        "score": 1,
        "label": "+1",
        "rationale": "Improved grazing management reduces negative effects and disturbances around seeps."
      },
      {
        "concern": "Drifted Snow",
        "score": 1,
        "label": "+1",
        "rationale": "Improved plant community structure and production increases snow capture"
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 3,
        "label": "+3",
        "rationale": "There will be increased infiltration, increased available water, and extended interflow yield."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Improve or maintain desired species composition and vigor of plant communities reduce erosion improve riparian function"
      },
      {
        "concern": "Groundwater Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Improve or maintain desired species composition and vigor of plant communities reduce erosion improve riparian function"
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Improved grazing increases plant vigor and uptake of nutrients."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Improved grazing increases plant vigor and uptake of nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Reduced runoff, grazing management, and properly placed and designed watering facilities will reduce risk of movement of pathogens in surface waters."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Increases soil microbial activity enhancing competition with pathogens."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Management will result in increased plant vigor and cover, decreasing sediment yields."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Managing for desirable plant health and vigor reduces runoff, erosion, and the need for pesticide applications."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Managing for desirable plant health and vigor reduces the need for pesticide applications."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Reduces soil surface evaporation, increases infiltration and reduces runoff."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Increased vigor of plant community which may increase contaminant uptake."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 3,
        "label": "+3",
        "rationale": "Improved vegetative cover reduces the generation of particulates."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 3,
        "label": "+3",
        "rationale": "Improved vegetative cover removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Objectionable Odor",
        "score": 1,
        "label": "+1",
        "rationale": "Proper management will spread livestock, reducing manure concentrations."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 3,
        "label": "+3",
        "rationale": "Management will increased health and vigor and competition by desirable plants which will decrease noxious and invasive plants."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "Improved plant and animal management enhances growing conditions of the desired plant community."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Grazing management is implemented to create or maintain the desired plant community."
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 3,
        "label": "+3",
        "rationale": "Management of plant communities reduces fuel loads."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 5,
        "label": "+5",
        "rationale": "Livestock numbers are in balance with available feed and forage that meets nutritional and productive needs for the kinds and classes of livestock."
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": 2,
        "label": "+2",
        "rationale": "Grazing management considers location of animals and available shelter(s) throughout the year."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 1,
        "label": "+1",
        "rationale": "Provide adequate quantity and quality of drinking water during period of occupancy."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 4,
        "label": "+4",
        "rationale": "Improve or maintain quantity and quality of forage for grazing and browsing animals\u2019 health and productivity while improving or maintaining the quantity and quality of food and/or cover available for wildlife"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "Prescribed grazing can improve and/or maintain forage for livestock while improving and/or maintaining riparian and aquatic habitats for wildlife"
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "+1",
        "rationale": "Improved grazing protects soil and water quality."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 2,
        "label": "+2",
        "rationale": "Reduces confined feeding operations and associated embodied costs."
      }
    ]
  },
  "533": {
    "name": "Pumping Plant",
    "unit": "no",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Subsidence",
        "score": 2,
        "label": "+2",
        "rationale": "Maintaining water levels reduces opportunity for organic material oxidation, however, if the pump is used as a drainage tool, the oxidation and resulting subsidence may increase."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 3,
        "label": "+3",
        "rationale": "Practice removes excessive sub- and surface water. Pumping plants support many other practices dictating water use and runoff control/management"
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "Provide drainage by the removal of  groundwater."
      },
      {
        "concern": "Seeps",
        "score": 2,
        "label": "+2",
        "rationale": "Provide drainage by the removal of  groundwater."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 2,
        "label": "+2",
        "rationale": "Provides control for better water distribution."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 2,
        "label": "+2",
        "rationale": "Provides control for better water distribution."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Pumping plant efficiency improvements will allow for reduced or more efficient use of combustion equipment, resulting in reduced emissions."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Pumping plant efficiency improvements will allow for reduced or more efficient use of combustion equipment, resulting in reduced emissions."
      },
      {
        "concern": "Emissions of Ozone Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Pumping plant efficiency improvements will allow for reduced or more efficient use of combustion equipment, resulting in reduced emissions."
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": 1,
        "label": "+1",
        "rationale": "Pumping plant efficiency improvements will allow for reduced or more efficient use of combustion equipment, resulting in reduced emissions."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Increased water availability enhances plant growth, health and vigor."
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 3,
        "label": "+3",
        "rationale": "Pumping plant is used to pressurize water for fire suppression."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 5,
        "label": "+5",
        "rationale": "Pumping plants facilitates the distribution of water to livestock."
      },
      {
        "concern": "Energy Efficiency of Equipment and Facilities",
        "score": 4,
        "label": "+4",
        "rationale": "Efficient pumping plant saves energy"
      }
    ]
  },
  "550": {
    "name": "Range Planting",
    "unit": "ac",
    "landUses": [
      "Forest",
      "Range",
      "Pasture",
      "Protected"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of adapted species increases vegetative cover and reduces erosion potential."
      },
      {
        "concern": "Wind Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of adapted species increases vegetative cover and reduces erosion potential."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of adapted species increases vegetative cover and reduces erosion potential."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Establishment of adapted species increases vegetative cover and reduces erosion potential."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 2,
        "label": "+2",
        "rationale": "Establishment of adapted species increases vegetative cover and reduces erosion potential."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Enhanced root development, litter accumulation, increased biological activity, and/or reduced tillage may improve soil structure."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 4,
        "label": "+4",
        "rationale": "Enhanced root development, litter accumulation, and increased biological activity."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Site adapted species contributes to the reduction of saline seep areas."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 3,
        "label": "+3",
        "rationale": "A decrease in bare ground and increase in plant root biomass provides habitat for soil organisms."
      },
      {
        "concern": "Aggregate Instability",
        "score": 3,
        "label": "+3",
        "rationale": "Increase in diversity of root structure and depth would enhance aggregate development"
      },
      {
        "concern": "Ponding and Flooding",
        "score": 2,
        "label": "+2",
        "rationale": "Increased vegetative cover and infiltration will help reduce runoff and overland flow - potentially preventing flooding, ponding."
      },
      {
        "concern": "Drifted Snow",
        "score": 1,
        "label": "+1",
        "rationale": "Warm Season grasses have a more rigid structure than cool season grasses and can maintain structural height under the weight of snow."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 2,
        "label": "+2",
        "rationale": "The plant species selected will be adapted to meet the seasonal distribution of moisture."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Improving vegetative cover will reduce runoff and erosion, and reduce the delivery of organics and nutrients to surface water."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation root systems and increased biological activity will uptake more nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The improved vegetative cover and increased soil microbiological activity will reduce movement of pathogens."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Increased soil microbial activity will enhance competition with pathogens."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "There will be improved vegetative cover with a reduction of runoff and sedimentation."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Plant species selected will decrease runoff and erosion."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "Plant species selected will decrease runoff and erosion."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Live plant growth reduces runoff and some plants may take up heavy metals."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Certain plant species can take up heavy metals reducing movement to ground water."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Dense vegetation will increase infiltration and reduce runoff.  Planting of range species in recharge areas may reduce movement of salts to seep areas and surface waters."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "There will be an increase in plant uptake when adapted plant species are used.  There is the slight potential for leaching of salt into ground water because of increased infiltration."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 3,
        "label": "+3",
        "rationale": "Establishing permanent vegetation reduces the potential for generation of particulates by wind erosion."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation strategy is to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "+4",
        "rationale": "Plants are selected and managed to maintain optimal productivity, health and ecological function."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 5,
        "label": "+5",
        "rationale": "Plant species that fit the local climate and soils, and have been tested and shown to grow well on the specific ecological site."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 5,
        "label": "+5",
        "rationale": "Plant species will be selected that accommodate seasonal livestock production and nutritional needs."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "Improvement of terrestrial wildlife habitat where current native vegetation is lacking"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "Establishment of vegetation adjacent to surface water will improve aquatic and riparian habitats."
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "+1",
        "rationale": "The action improves infiltration, increases shade and provides for thermal regulation of gravitational water moving laterally to open water."
      }
    ]
  },
  "561": {
    "name": "Heavy Use Area Protection",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Establishment of vegetative cover, surfacing with suitable materials, or installing needed structures will provide needed cover to protect area from soil erosion."
      },
      {
        "concern": "Wind Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "The surface is protected from erosion by establishing vegetative cover, by surfacing with suitable materials, and/or by installing needed structures."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "The surface is protected from erosion by establishing vegetative cover, by surfacing with suitable materials, and/or by installing needed structures."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "The surface is protected from erosion by establishing vegetative cover, by surfacing with suitable materials, and/or by installing needed structures."
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "+1",
        "rationale": "The HUAP area will be used preferentially and the area adjacent to the site will have less compaction."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": -2,
        "label": "-2",
        "rationale": "Area treated does not provide good environment for organisms"
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "+1",
        "rationale": "Treated area stabilizes soil and prevents erosion"
      },
      {
        "concern": "Ponding and Flooding",
        "score": -1,
        "label": "-1",
        "rationale": "Impermeable surfaces will cause increased runoff."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Increases opportunity for surface water movement"
      },
      {
        "concern": "Groundwater Depletion",
        "score": -1,
        "label": "-1",
        "rationale": "reduces opportunity time for infiltration"
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "HUAs will allow collection of manure that would otherwise runoff to contaminate surface water"
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Enables better runoff management"
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Protection can reduce erosion and sediment."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 2,
        "label": "+2",
        "rationale": "Stabilizing high-traffic areas can reduce the amount of dust generated from human, animal and vehicular traffic."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "This action reduces inefficient travel patterns around animal feeding operations and manure management operations"
      }
    ]
  },
  "575": {
    "name": "Trails and Walkways",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Pathways may direct travel away from erosion prone areas."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Pathways may direct travel away from erosion prone areas."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Pathways may direct travel away from erosion prone areas."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Traffic is diverted away from problem area and can facilitate healing of gully."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 2,
        "label": "+2",
        "rationale": "Recreational traffic is diverted away from problem area and can facilitate healing."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Controlled traffic confines compaction to a more limited area."
      },
      {
        "concern": "Aggregate Instability",
        "score": -1,
        "label": "-1",
        "rationale": "Compaction of area used for trail. Prevents instability in other areas by confining traffic to trail"
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Trails and Walkways can move traffic away from sensitive areas"
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Suspended sediment and turbidity in surface water will decrease due to controlled traffic and reduced erosion"
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Stabilized trails can improve cover on other areas"
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 2,
        "label": "+2",
        "rationale": "Trails provide firebreaks and access to sites for fuel reduction activities."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 1,
        "label": "+1",
        "rationale": "Provides access to previously inaccessible feeding areas."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 1,
        "label": "+1",
        "rationale": "Provides access to previously inaccessible water areas."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 4,
        "label": "+4",
        "rationale": "By confining animals to a trail, animals will stay out of the stream and away from wildlife cover sources."
      }
    ]
  },
  "580": {
    "name": "Streambank and Shoreline Protection",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 5,
        "label": "+5",
        "rationale": "Stream banks are stabilized."
      },
      {
        "concern": "Aggregate Instability",
        "score": 2,
        "label": "+2",
        "rationale": "Increase soil stability"
      },
      {
        "concern": "Ponding and Flooding",
        "score": 3,
        "label": "+3",
        "rationale": "Improved channel conditions will allow for increased flows, decreased flooding"
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Stabilizing eroding banks will reduce the delivery of nutrients and organic material in the soil profile to surface water."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Elimination of eroding banks in areas adjacent to feedlots and livestock stream accesses."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Reduces erosion on banks and shorelines."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "If used, vegetation residue stores carbon."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "+4",
        "rationale": "Protection measures improves site conditions to enhance plant health and vigor of the desired plant community."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Protection measures create or maintain the desired plant community."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 1,
        "label": "+1",
        "rationale": "Re-establishment of streambank vegetation can provide additional forage."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation provides cover and food as well as bank stabilization"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation provides food and shade"
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "+1",
        "rationale": "The action includes vegetation along stream courses."
      }
    ]
  },
  "584": {
    "name": "Channel Bed Stabilization",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "The action stabilizes channel to prevent further erosion."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 2,
        "label": "+2",
        "rationale": "Stabilizes channel to prevent further degradation and improves bank stabilization."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 2,
        "label": "+2",
        "rationale": "Reduced channel degradation improves ground water levels and surface water levels in floodplains, riparian areas, and wetlands."
      },
      {
        "concern": "Seeps",
        "score": 2,
        "label": "+2",
        "rationale": "Reduced channel degradation improves ground water levels in floodplains, riparian areas, and wetlands."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Maintaining stable channels usually results in decreased suspended sediment."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "+4",
        "rationale": "Noxious and invasive plants are removed from streambank and replaced with stabilization species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "When species are selected, they are adapted and suited."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "The action design addresses stream water quality and fish habitat, which includes stream temperature."
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "+1",
        "rationale": "The action design addresses stream water quality and fish habitat, which includes stream temperature."
      }
    ]
  },
  "587": {
    "name": "Structure for Water Control",
    "unit": "no",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Ponding and Flooding",
        "score": 2,
        "label": "+2",
        "rationale": "Structure used for flow control, or level regulation of water."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 2,
        "label": "+2",
        "rationale": "Provides control for better water distribution."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 5,
        "label": "+5",
        "rationale": "Depending on the application, structure for water control can be used to retain water."
      },
      {
        "concern": "Groundwater Depletion",
        "score": 5,
        "label": "+5",
        "rationale": "Depending on the application, structure for water control can be used to retain water."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 2,
        "label": "+2",
        "rationale": "Provides control for better water distribution."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Decrease in water velocity will result in reduction in suspended sediments."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 1,
        "label": "+1",
        "rationale": "Captured water in structures can supplement stock water."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 4,
        "label": "+4",
        "rationale": "Structures can be used to modify aquatic water levels or provide access to wildlife via fish ladder."
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "+1",
        "rationale": "The action is used to control water releases and regulate surface water temperature."
      }
    ]
  },
  "595": {
    "name": "Pest Management Conservation System",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "PAMS Activities can reduce agricultural operation water erosion."
      },
      {
        "concern": "Wind Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "PAMS activities can reduce risks to soil, air, drift and volatilization losses."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "PAMS activities can reduce the risks to solution and adsorbed runoff losses."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "PAMS activities can reduce the risks to solution and adsorbed runoff losses."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Soil compaction can be decreased by optimizing the timing and application of PAMS activities."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 2,
        "label": "+2",
        "rationale": "PAMS activities can improve soil organism habitat"
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "PAMS activities can reduce risks to solution and adsorbed runoff losses."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 5,
        "label": "+5",
        "rationale": "PAMS activities can reduce the risks from solution and adsorbed runoff losses to improve surface water quality."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 5,
        "label": "+5",
        "rationale": "PAMS activities can reduce the risks from leaching losses and improve groundwater quality."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 2,
        "label": "+2",
        "rationale": "PAMS activities can reduce the effects of chemical drift of liquid particles."
      },
      {
        "concern": "Emissions of Ozone Precursors",
        "score": 2,
        "label": "+2",
        "rationale": "PAMS activities can reduce volatilization of VOCs."
      },
      {
        "concern": "Objectionable Odor",
        "score": 1,
        "label": "+1",
        "rationale": "PAMS activities can reduce volatilization of VOCs."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 5,
        "label": "+5",
        "rationale": "PAMS activities can reduce plant pest pressures. Judicious use of chemical with PAMS and other techniques to control pests,"
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 2,
        "label": "+2",
        "rationale": "PAMS activities can reduce the negative impacts to livestock water quality."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "PAMS activities can improve terrestrial habitat decreasing competition."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 2,
        "label": "+2",
        "rationale": "PAMS and Mitigation activities can reduce pesticide contaminants in aquatic habitat."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "PAMS activities can result in a reduction of field operations."
      }
    ]
  },
  "601": {
    "name": "Vegetative Barrier",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 5,
        "label": "+5",
        "rationale": "Stiff-stemmed vegetation planted along the contour or across areas of concentrated flow slows runoff, effectively reducing slope length and increasing infiltration ."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Stiff-stemmed vegetation effectively reduces the unsheltered distance when oriented across the prevailing wind erosion direction."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Installation of barrier across concentrated flows will reduce ephemeral erosion."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "+1",
        "rationale": "Plant materials can be selected to improve soil organism habitat, permanent root system improves connectivity to the field."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Solid organics and nutrients attached to sediment may be filtered out. Soluble organics infiltrate into the soil and may be taken up by plants and soil organisms. Soluble contaminants will pass through the barrier and may reach surface water."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetative barriers capture sediment-bound pathogens and retard pathogen movement, allowing more time for mortality to occur before pathogens can reach water bodies."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation slows runoff, filters sediment."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action increases infiltration and reduces runoff, which may reduce salt movement off-site. Dissolved salts and contaminants may not be filtered by the barrier and reach surface waters."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetative barriers can be effective in filtering dust and ammonia emissions."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Emissions of Ozone Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Vegetative barriers can be effective in filtering VOC emissions."
      },
      {
        "concern": "Objectionable Odor",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetative barriers can be effective in filtering emissions of dust and odorous gases."
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetative barriers can be effective in filtering ammonia emissions."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 1,
        "label": "+1",
        "rationale": "Barrier provides cover and food, improves connectivity in field."
      }
    ]
  },
  "606": {
    "name": "Subsurface Drain",
    "unit": "ft",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Reducing soil profile saturation increases infiltration by improving drainage and therefore decreases water runoff."
      },
      {
        "concern": "Wind Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "Improving drainage may increase surface soil drying."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Reducing soil profile saturation increases infiltration by improving drainage and therefore decreases water runoff."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Interception water and reduction of seeps that can cause gully formation."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Interception water and reduction of seeps that can cause streambank instability."
      },
      {
        "concern": "Subsidence",
        "score": -2,
        "label": "-2",
        "rationale": "Lowering of water table allows the oxidation of organic matter."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Soils have less risk of compaction when they are dryer."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": -2,
        "label": "-2",
        "rationale": "Reducing water table increases oxidation of organic matter"
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 2,
        "label": "+2",
        "rationale": "The leached salts may be removed from the soil through drainage."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 4,
        "label": "+4",
        "rationale": "Removal of excessive surface water through drainage will reduce flooding and ponding."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 4,
        "label": "+4",
        "rationale": "Control of water table - subsurface water is collected and conveyed to a proper outlet."
      },
      {
        "concern": "Seeps",
        "score": 4,
        "label": "+4",
        "rationale": "Interception of excessive seepage through drainage."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 1,
        "label": "+1",
        "rationale": "Drains can collect water for beneficial use or reuse and improved soil, water air relationship."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 2,
        "label": "+2",
        "rationale": "Drains can collect water for beneficial use or reuse and improved soil, water air relationship."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": -2,
        "label": "-2",
        "rationale": "Collecting and releasing nutrient laden water removed from fields to receiving surface waters."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action collects and removes water and soluble nutrients from the site."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Pathogens leached from the soil will be intercepted before reaching groundwater."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Runoff and resulting erosion will be decreased"
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action decreases runoff and promotes aerobic degradation of pesticide residues.   Avoid direct outlet to surface water."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "The action decreases deep percolation and promotes aerobic degradation of pesticide residues."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Heavy metals leached from the soil will be intercepted before reaching groundwater."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": -2,
        "label": "-2",
        "rationale": "Percolating water picks up salts that are then collected in tile lines and outletted to surface waters."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "Leaching of saline and sodic soils will be intercepted before salinity reaches groundwater."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "+2",
        "rationale": "Improved drainage enhances growing environment for non-hydrophytes.  If hydrophytes are desired, drainage will increase the problem."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 4,
        "label": "+4",
        "rationale": "Quantity and quality of forage species will be improved if drainage is installed to enhance their production."
      }
    ]
  },
  "612": {
    "name": "Tree and Shrub Establishment",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 5,
        "label": "+5",
        "rationale": "Vegetation and surface litter reduces erosive water energy."
      },
      {
        "concern": "Wind Erosion",
        "score": 5,
        "label": "+5",
        "rationale": "Tall vegetation creates a wind shadow, reduces erosive wind velocities and provides a stable area which stops saltating particles."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation, surface litter and roots reduce erosive energy of concentrated flows."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation, surface litter and roots reduce erosive energy of concentrated flows."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 2,
        "label": "+2",
        "rationale": "Roots of vegetation binds the soil making it resistant to water flow erosion."
      },
      {
        "concern": "Compaction",
        "score": 2,
        "label": "+2",
        "rationale": "Root penetration and organic matter helps restore soil structure."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 4,
        "label": "+4",
        "rationale": "Establishment of permanent woody vegetation can lead to increased root and shoot development. Decomposition increases soil organic matter."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Woody vegetation takes up limited quantities of salts and other chemicals."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 5,
        "label": "+5",
        "rationale": "Root turnover and litter/detritus from permanent vegetation increases organic matter and organism habitat."
      },
      {
        "concern": "Aggregate Instability",
        "score": 5,
        "label": "+5",
        "rationale": "Roots of trees and forages physically hold soils; organic matter inputs improve soil stability."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "+2",
        "rationale": "Deep rooted plants uptake excess water."
      },
      {
        "concern": "Seeps",
        "score": 2,
        "label": "+2",
        "rationale": "Deep rooted plants uptake excess water."
      },
      {
        "concern": "Drifted Snow",
        "score": 1,
        "label": "+1",
        "rationale": "Snow is captured and deposited down wind of planted trees and shrubs."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 1,
        "label": "+1",
        "rationale": "Adapted and managed vegetative production allows more efficient use of  available water."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 3,
        "label": "+3",
        "rationale": "Permanent vegetation reduces wind and creates a microclimate where available water is used more efficiently."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Woody vegetation captures and delays pathogen movement and thereby increase their mortality."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Increased vegetative cover and soil microbial activity can enhance competition with pathogens."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 3,
        "label": "+3",
        "rationale": "Vegetation provides cover, reduces wind velocities, and increases infiltration."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action reduces runoff and the need for pesticide use.  Also, trees and shrubs take up pesticide residues."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action reduces the need for pesticide use and trees and shrubs take up pesticide residues."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Some plants may take up heavy metals."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Establishing metal-accumulating trees and shrubs may remove heavy metals from the soil profile."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "The action promotes contaminant uptake by plants."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action may promote contaminant uptake by plants."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "Permanent vegetative cover reduces wind erosion and fugitive dust generation."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Objectionable Odor",
        "score": 2,
        "label": "+2",
        "rationale": "Vegetation will reduce wind movement and can intercept odors."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 5,
        "label": "+5",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 5,
        "label": "+5",
        "rationale": "Plants selected  are adapted and suited."
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": 2,
        "label": "+2",
        "rationale": "Tall vegetation provides shelter."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "+5",
        "rationale": "Plants may be chosen and managed to enhance food value, and provide cover and shelter, for desired wildlife species."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 4,
        "label": "+4",
        "rationale": "Trees and shrubs intercept precipitation and provide infiltration sites to reduce runoff; this improves water quality and aquatic habitat. Litter fall provides detritus substrate for aquatic invertebrates"
      },
      {
        "concern": "Elevated water temperature",
        "score": 4,
        "label": "+4",
        "rationale": "Near streams and other water bodies, trees and shrubs provide shade to moderate water temperature."
      },
      {
        "concern": "Energy Efficiency of Equipment and Facilities",
        "score": 3,
        "label": "+3",
        "rationale": "Plantings reduce need for heating and cooling around farmsteads"
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "Convert land use from more to less intensive operations."
      }
    ]
  },
  "634": {
    "name": "Waste Transfer",
    "unit": "no",
    "landUses": [
      "Farmstead"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "The land application process may disturb the soil surface and increase the potential of erosion by water."
      },
      {
        "concern": "Wind Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "The land application process may disturb the soil surface and increase the potential of erosion by wind."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": -1,
        "label": "-1",
        "rationale": "The land application process may disturb the soil surface and increase the potential of erosion by water."
      },
      {
        "concern": "Compaction",
        "score": -1,
        "label": "-1",
        "rationale": "Land application equipment will tend to compact the soil in the area of travel."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 1,
        "label": "+1",
        "rationale": "Water content of material applied from waste storage/treatment facilities can increase soil moisture."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Proper handling of wastes will decrease the potential for surface water contamination in animal production areas."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "The action decreases the potential for ground water contamination in the animal production area."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "Decrease in potential surface water contamination in the animal production areas.  May be limited increase in surface  water contamination in the areas where manure is land applied."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "The action insures wastes are properly handled and pathogens are not available for infiltration or runoff."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action insures wastes are properly handled and reduces the potential for salt runoff."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "The action insures wastes are properly handled and contaminants are not available for infiltration."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": -1,
        "label": "-1",
        "rationale": "Movement and application of material can increase emissions of particulates. Waste products transferred through a piping system should have no effect on emissions of particulate matter"
      },
      {
        "concern": "Emissions of Ozone Precursors",
        "score": -1,
        "label": "-1",
        "rationale": "Movement and application of material can increase emissions. Waste products transferred through a piping system should have no effect on emissions of ozone precursors"
      },
      {
        "concern": "Objectionable Odor",
        "score": -1,
        "label": "-1",
        "rationale": "Movement and application of material  can increase emissions of particulates, VOCs, and  odors."
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": -1,
        "label": "-1",
        "rationale": "Movement and application of material  can increase emissions of ammonia."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": -1,
        "label": "-1",
        "rationale": "Material may contain weed seeds and other contaminants as a result of livestock consuming feed containing weed seed."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "May be used to support reduction of mobile equipment used to move manure more efficiently."
      }
    ]
  },
  "642": {
    "name": "Water Well",
    "unit": "no",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Increased vegetated cover due to better distribution of water reduces soil erosion."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Increased vegetated cover due to better distribution of water reduces soil erosion."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "+1",
        "rationale": "Increased vegetated cover due to better distribution of water reduces soil erosion."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "+1",
        "rationale": "Does improve when livestock are moved out of a water course and to watering tanks fed by wells."
      },
      {
        "concern": "Subsidence",
        "score": -1,
        "label": "-1",
        "rationale": "In some areas, pumping large volumes of groundwater from a well may cause subsidence."
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 1,
        "label": "+1",
        "rationale": "Where well flows are used for irrigation, contaminants can be leached below the root zone."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 1,
        "label": "+1",
        "rationale": "Seasonal high water table drops in shallow unconfined aquifers only."
      },
      {
        "concern": "Surface Water Depletion",
        "score": -1,
        "label": "-1",
        "rationale": "When groundwater source is connected to surface water, a well will deplete surface water."
      },
      {
        "concern": "Groundwater Depletion",
        "score": -3,
        "label": "-3",
        "rationale": "Groundwater usage lowers groundwater levels because usage is greater than recharge rates for groundwater."
      },
      {
        "concern": "Inefficient Irrigation Water Use",
        "score": 2,
        "label": "+2",
        "rationale": "Well development will provide a dependable supply of water allowing more concentrated management."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "Use of wells to irrigate previously non irrigated land will increase the likelihood of soluble and sediment-attached contaminants moving off-site.  Probable less contaminants on grazing lands"
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "Use of wells to irrigate previously non irrigated land will increase the likelihood of soluble and sediment-attached contaminants moving off-site.  Probable less contaminants on grazing lands"
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "Use of wells to irrigate previously non irrigated land will increase the likelihood of soluble and sediment-attached contaminants moving off-site.  Probable less contaminants on grazing lands"
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "Use of wells to irrigate previously non irrigated land will increase the likelihood of soluble and sediment-attached contaminants moving off-site.  Probable less contaminants on grazing lands"
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": -1,
        "label": "-1",
        "rationale": "Use of wells to irrigate previously non irrigated land will increase the likelihood of soluble and sediment-attached contaminants moving off-site.  Probable less contaminants on grazing lands"
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "A well can provide water available for dust suppression."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 1,
        "label": "+1",
        "rationale": "Increased availability and managed application of irrigation water enhances plant growth, health and vigor."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 2,
        "label": "+2",
        "rationale": "Improved distribution of animals makes forage more readily available to livestock."
      },
      {
        "concern": "Inadequate Livestock Water Quantity, Quality and Distribution",
        "score": 5,
        "label": "+5",
        "rationale": "Wells facilitate the availability and distribution of water. Groundwater quality may be an improvement over surface water."
      },
      {
        "concern": "Energy Efficiency of Equipment and Facilities",
        "score": 1,
        "label": "+1",
        "rationale": "A properly designed well will allow use of an efficient pumping system."
      }
    ]
  },
  "656": {
    "name": "Constructed Wetland",
    "unit": "ac",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "+1",
        "rationale": "Practice will provide added benefit of temporary storm runoff control, storage though not main purpose."
      },
      {
        "concern": "Surface Water Depletion",
        "score": -1,
        "label": "-1",
        "rationale": "Use of this practice can lead to increased evaporation of wastewater effluent."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 4,
        "label": "+4",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 4,
        "label": "+4",
        "rationale": "Pathogens are trapped in the wetland."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 3,
        "label": "+3",
        "rationale": "Microbial activity in wetlands can reduce pathogen levels."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 5,
        "label": "+5",
        "rationale": "System traps and holds suspended materials from entering surface waters."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "+2",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 4,
        "label": "+4",
        "rationale": "Vegetation and anaerobic conditions trap heavy metals."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Heavy metals attached to sediment can be trapped in wetlands."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Any salts in surface runoff will be detained in the wetland. Some wetland plants may take up salts."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Any salinity in runoff or wastewater will be assimilated in the wetland rather than infiltrating to groundwater."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "+1",
        "rationale": "The accumulation of organic matter and sediments sequester carbon.  However, anaerobic conditions can promote the generation of methane."
      },
      {
        "concern": "Objectionable Odor",
        "score": -1,
        "label": "-1",
        "rationale": "Anaerobic conditions can promote the generation of hydrogen sulfide and other odorous compounds."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": -2,
        "label": "-2",
        "rationale": "Could create habitat for noxious invasive plants"
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "+4",
        "rationale": "Plants selected are adapted and suited."
      }
    ]
  },
  "666": {
    "name": "Forest Stand Improvement",
    "unit": "ac",
    "landUses": [
      "Forest",
      "Pasture",
      "Protected",
      "Other Rural Land"
    ],
    "effects": [
      {
        "concern": "Sheet and Rill Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Trees and other vegetation are cut or killed, opening up the canopy and allowing additional light to reach the ground, stimulating understory vegetation and holding soil in place.  Woody debris is left on site in contact with the ground surface."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 4,
        "label": "+4",
        "rationale": "Trees and other vegetation are cut or killed, opening up the canopy and allowing additional light to reach the ground, stimulating understory vegetation and holding soil in place.  Woody debris is left on site in contact with the ground surface."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 2,
        "label": "+2",
        "rationale": "Trees and other vegetation are cut or killed, opening up the canopy and allowing additional light to reach the ground, stimulating understory vegetation and holding soil in place.  Woody debris is left on site in contact with the ground surface."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 2,
        "label": "+2",
        "rationale": "Trees and other vegetation are cut or killed, opening up the canopy and allowing additional light to reach the ground, stimulating understory vegetation and holding soil in place.  Woody debris is left on site in contact with the ground surface."
      },
      {
        "concern": "Compaction",
        "score": -1,
        "label": "-1",
        "rationale": "Equipment used to harvest or remove forest products can compact forest soils; however, forest management plans and practice plans will minimize impacts."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Trees and other vegetation are cut or killed; decomposition of woody debris and dead root systems increases soil OM."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "+1",
        "rationale": "When trees and other vegetation are cut or killed, woody debris, leaf litter, and dead root systems become food for soil organisms. Increased heat and light can alter habit in +/- ways."
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "+1",
        "rationale": "Effects on soil stability are +/-. Increased plant vigor holds soil, organic inputs improve stability, but associated road/trail construction/ maintenance can be a negative impact."
      },
      {
        "concern": "Naturally Available Moisture Use",
        "score": 3,
        "label": "+3",
        "rationale": "Excess trees and undesired vegetation are removed which reallocates water to remaining desired vegetation or may provide additional water yield from the site."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "+1",
        "rationale": "Excess trees and undesired vegetation are removed which leaves more moisture on site to be allocated to desired vegetation."
      },
      {
        "concern": "Groundwater Depletion",
        "score": 2,
        "label": "+2",
        "rationale": "Excess trees and undesired vegetation are removed which provides additional groundwater recharge to the site."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Management may includes the use of pesticides; stand entry may lead to invasion of undesired plants and pests in some case, but increased health and vigor of desired tree species may reduce the need for pesticide use in others."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 2,
        "label": "+2",
        "rationale": "As the vigor of the stand increases following removal of all or part of the overstory, nutrient uptake increases."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Removal of canopy/woody vegetation exposes the site and increases mortality of pathogens that would have otherwise entered surface water."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "Removal of canopy/woody vegetation exposes the site and increases mortality of pathogens that would have otherwise entered ground water."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Removal of overstory canopy increases  vigor of ground cover that can increase heavy metal uptake and reduces runoff."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "+1",
        "rationale": "As the vigor of the stand increases following removal of all or part of the overstory, uptake of heavy metals and some pollutants increases, reducing the potential for leaching."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "+1",
        "rationale": "Removal of overstory canopy can increase the amount and vigor of ground cover, slowing runoff and increasing infiltration."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "On fire prone sites, there may be a minimal reduction of particulate matter through reduced incidence of wildfire; however, this improvement is partly offset by emissions from equipment used in stand management."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 3,
        "label": "+3",
        "rationale": "Decomposition increases with canopy opening and releases carbon stored on site. Increased vigor of remaining plants increases their rate of capture of CO2 but it may be many years before on-site storage is recouped. Carbon may be stored in long-lived wood products, or released as CO2 soon after harvest. On some sites there is a decrease in CO2 emissions from reduced incidence of wildfires."
      },
      {
        "concern": "Emissions of Ozone Precursors",
        "score": 1,
        "label": "+1",
        "rationale": "On fire prone sites, there may be a minimal reduction of ozone precursors through reduced incidence of wildfire; however, this improvement is partly offset by emissions from equipment used in stand management."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 3,
        "label": "+3",
        "rationale": "Noxious and invasive plants are controlled."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "+5",
        "rationale": "Most productive, healthy and vigorous plants are retained."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 5,
        "label": "+5",
        "rationale": "Plants selected for retention are those that make the stand more desirable in structure and composition."
      },
      {
        "concern": "Wildfire Hazard from Biomass Accumulation",
        "score": 5,
        "label": "+5",
        "rationale": "Canopy and understory removal reduces fuel loadings, breaks up fuel continuity, removes \"ladder\" fuels."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 2,
        "label": "+2",
        "rationale": "Changes in stand structure may increase forage, but typically not by an amount that would reduce limitations on livestock production."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "+2",
        "rationale": "Changes in stand structure and composition has positive effects on cover and shelter for certain wildlife species and negative effects on others. Decreases in snags, cavity trees, and large trees may affect some less-common species."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "+1",
        "rationale": "Increased plant vigor and understory development may improve water quality through interception and filtering."
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "+1",
        "rationale": "Use of Best Management Practices, including maintaining vegetative cover in riparian zones, should improve water temperature."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "+1",
        "rationale": "Convert land use from more to less intensive operations.  The incidence of wildfire is reduced, and energy use associated with fighting wildfire is also reduced."
      }
    ]
  }
};
