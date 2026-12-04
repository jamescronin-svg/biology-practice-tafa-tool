// data-cppe.js — NRCS FY2027 National Conservation Practice Physical Effects (CPPE) Matrix
// Extracted from cppe-fy27-national.xlsx (Numerical Matrix, Physical Effects, and Landuse sheets)
var CPPE_FISCAL_YEAR = "FY 2027";
var CPPE_RATING_SCALE = {
  "5": "Substantial Improvement",
  "4": "Moderate to Substantial Improvement",
  "3": "Moderate Improvement",
  "2": "Slight to Moderate Improvement",
  "1": "Slight Improvement",
  "0": "No Effect",
  "-1": "Slight Worsening",
  "-2": "Slight to Moderate Worsening",
  "-3": "Moderate Worsening",
  "-4": "Moderate to Substantial Worsening",
  "-5": "Substantial Worsening"
};

var CPPE_DATA = {
  "390": {
    "name": "Riparian Herbaceous Cover",
    "unit": "ac.",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Vegetation and dense roots protects and binds the soil making it resistant to water flow erosion."
      },
      {
        "concern": "Compaction",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Root penetration and organic matter helps restore soil structure."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Increased vegetative matter and its breakdown increases soil organic matter."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Establishment and management of cover creates or maintains the desired plant community."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Vegetation protects soil surface and traps sediment, nutrients and other materials."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Herbaceous plants provide some shade and protect banks, improving aquatic habitat"
      },
      {
        "concern": "Elevated water temperature",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Herbaceous plants provide some shade and protect banks, moderating stream temperature."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Vegetation traps pathogens providing increased opportunity for solar and microbial action to destroy some"
      },
      {
        "concern": "Concentration of Salts or other Chemicals",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Increased vegetation will increase salt uptake and increased organic matter may tie up salts and other chemicals."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Riparian areas capture and delay pathogen movement and increase pathogen mortality. Soil microbial activity enhances competition with pathogens."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Pesticide degradation may be improved by increased soil organic matter and biological activity."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "The action reduces runoff and traps adsorbed pesticides."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "The action filters sediment, and some plants may take up heavy metals."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Plants uptake excess water."
      },
      {
        "concern": "Seeps",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Plants uptake excess water."
      },
      {
        "concern": "Sheet and Rill Erosion",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Vegetation and surface litter reduces erosive water energy on the planted site."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "If wildlife is focus, establishment of riparian herbaceous cover may provide food or cover for wildlife species"
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Improved aggregation with perennial root system and organic matter turnover."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Vegetative cover reduces wind erosion and provides a stable area which stops saltating particles."
      },
      {
        "concern": "Energy Efficiency of Farming and Ranching Practices and Field Operations",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Reduced energy due to conversion of crop to permanent cover. Reduced energy due to ephemeral gully erosion management. Potential for biomass product."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Vegetation reduces erosive energy of concentrated flows."
      },
      {
        "concern": "Feed and Forage Imbalance",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "These sites may be used as feed and forage by livestock if the intended purpose is maintained."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action may result in metal uptake by some plants."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action may result in some uptake by plants."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action increases infiltration and reduces runoff."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Increased diversity of live root impacts food and shelter"
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Dense herbaceous vegetation reduces erosion from wind."
      },
      {
        "concern": "Ponding and Flooding",
        "score": -2,
        "label": "Slight to Moderate Worsening",
        "rationale": "Riparian cover and vegetation will promote flooding and ponding"
      }
    ]
  },
  "420": {
    "name": "Wildlife Habitat Planting",
    "unit": "ac.",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Wildlife habitat is established by planting herbaceous plants or shrubs"
      },
      {
        "concern": "Elevated water temperature",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Benefit realized when planting adjacent to stream"
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Establishment of permanent vegetation may provide competition that would slow the spread of noxious plants."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Plants selected are adapted and suited."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Benefit realized when planting in association with stream or other water body"
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Improved aggregation with perennial root system and organic matter turnover."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Vegetation and cover can reduce overland flow. Permanent roots stabilize site."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Increased cover will reduce runoff."
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Permanent vegetation will increase roots and organic matter, helping to restore soil structure."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "An increase in perennial vegetation and cover will improve infiltration, protect the soil surface and decrease soil detachment by concentrated flow."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Wildlife habitat plantings may potentially intercept nutrients prior to reaching surface water."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Establishing permanent vegetation will increase biomass production, infiltration and root establishment."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Wildlife habitat plantings may reduce runoff and trap adsorbed pesticides."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Wildlife habitat plantings may potentially intercept salts prior to reaching surface water."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Wildlife habitat plantings may potentially intercept sediment prior to reaching surface water."
      },
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Increased vegetation and cover will improve infiltration and decrease soil detachment by water."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Increased diversity of live root impacts food and shelter"
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "An increase in vegetation and cover will protect the soil surface and decrease soil detachment by wind."
      }
    ]
  },
  "422": {
    "name": "Hedgerow Planting",
    "unit": "ft.",
    "landUses": [
      "Crop",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Plant Structure and Composition",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Plants selected are adapted and suited."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Drifted Snow",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Tall vegetation will trap snow upwind of structures and animal concentration areas."
      },
      {
        "concern": "Emissions of Airborne Reactive Nitrogen",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Permanent rows of trees or shrubs can intercept and trap airborne ammonia."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Permanent rows of trees or shrubs can reduce wind erosion and intercept and trap airborne particles and ammonia."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Nutrients from runoff are removed when the strips of vegetation are established where they can intercept overland flow or wind-borne soil."
      },
      {
        "concern": "Objectionable Odor",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Can be used to intercept and filter odorous gases."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Permanent vegetation increases soil organic matter in the footprint of the practice."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Plants selected will be maintained at optimal growing conditions for the intended purpose."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "If designed to benefit wildlife, may provide food, cover, shelter or habitat connectivity for wildlife species"
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Root development in the footprint of the practice will improve soil structure and porosity."
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Use of this practice along small streams increases shade and moderates stream temperatures."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Vegetation removes CO2 from the air and stores it in the form of carbon in the plants and soil."
      },
      {
        "concern": "Inadequate Livestock Shelter",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Hedgerows can provide some shade and protection from wind."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action reduces pesticide drift and may reduce runoff and erosion. Also, the borders may attract beneficial insects or trap insect pests which reduce the need for pesticide applications."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Sediment from runoff are removed when the strips of vegetation are established where they can intercept overland flow or wind-borne soil."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Dense vegetation traps saltating particles."
      }
    ]
  },
  "643": {
    "name": "Restoration of Rare or Declining Natural Communities",
    "unit": "ac.",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Improvement in cases where aquatic habitats / systems are focus"
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Restores abiotic conditions necessary to support a rare or declining natural community"
      },
      {
        "concern": "Elevated water temperature",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Restoration of habitat adjacent to streams or water bodies will moderate surface water temperatures."
      }
    ]
  },
  "645": {
    "name": "Wildlife Habitat Management",
    "unit": "ac.",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Habitat is maintained or improved for the benefit of wildlife"
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Vegetation is managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Plants are managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Management and improvement measures create or maintain the desired plant communities."
      },
      {
        "concern": "Emissions of Particulate Matter (PM) and PM Precursors",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Vegetative cover reduces wind erosion and fugitive dust generation."
      },
      {
        "concern": "Aggregate Instability",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Improved aggregation with perennial root system and organic matter turnover."
      },
      {
        "concern": "Bank Erosion from Streams, Shorelines or Water Conveyance Channels",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Maintenance and management of vegetation and cover can reduce overland flow. Permanent roots stabilize site."
      },
      {
        "concern": "Classic Gully Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Maintenance and management of vegetation and cover will reduce runoff."
      },
      {
        "concern": "Compaction",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Maintenance and management of permanent vegetation continues to increase roots and organic matter, helping to restore soil structure."
      },
      {
        "concern": "Elevated water temperature",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Sound management of upland vegetation tends to improve watershed conditions."
      },
      {
        "concern": "Ephemeral Gully Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Maintenance and management of perennial vegetation and cover will improve infiltration, protect the soil surface and decrease soil detachment by concentrated flow."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Permanent vegetation will uptake excess nutrients."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Maintaining and managing permanent vegetation continues to increase biomass production, infiltration and root establishment."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Maintained and managed wildlife habitat plantings may reduce runoff and trap adsorbed pesticides."
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Managed and maintained wildlife habitat plantings may potentially intercept salts prior to reaching surface water."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Maintained and managed wildlife habitat may potentially intercept sediment prior to reaching surface water."
      },
      {
        "concern": "Sheet and Rill Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Maintenance and management of permanent vegetation and cover will improve infiltration and decrease soil detachment by water."
      },
      {
        "concern": "Soil Organism Habitat Loss or Degradation",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Maintenance and management of vegetation continues to increase diversity of live root impacting food and shelter."
      },
      {
        "concern": "Wind Erosion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Maintenance and management of permanent vegetation and cover will protect the soil surface and decrease soil detachment by wind."
      }
    ]
  },
  "646": {
    "name": "Seasonal Water Management for Wildlife",
    "unit": "ac.",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Provides access to seasonal standing water for fish species during critical rearing periods."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Provides essential habitat elements for wildlife requiring standing or pooled water for a portion of their life cycle"
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Moist soil management creates or maintains the desired plant community."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Vegetation, microbes, and sediments may trap pathogens."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Vegetation and anaerobic conditions trap heavy metals."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Ponding slows water velocity, allowing sediment to settle."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Organic matter oxidation is reduced in flooded areas. Where soil moisture is enhanced vegetative growth will be increased."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action requires ponding water which will increase infiltration in ponded areas. Infiltrating waters may leach heavy metals."
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Management of water to establish vegetation desirable for wildlife is expected to retard invasive plants."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Shallow water pools will provide temporary runoff flow and flood storage however it will also hold shallow water ponds and flood fields in a controlled manner"
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": ""
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Groundwater",
        "score": -1,
        "label": "Slight Worsening",
        "rationale": "The action requires ponding water, which will increase infiltration in ponded areas. Infiltrating waters may leach pathogens."
      },
      {
        "concern": "Salts Transported to Groundwater",
        "score": -1,
        "label": "Slight Worsening",
        "rationale": "The action requires ponding water which will increase infiltration in ponded areas, which may carry soluble salts to groundwater."
      }
    ]
  },
  "647": {
    "name": "Early Successional Habitat Development/Management",
    "unit": "ac.",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 5,
        "label": "Substantial Improvement",
        "rationale": "Plant succession is managed to provide habitat for wildlife species requiring early successional habitat for all or part of their life cycle"
      },
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Vegetation is installed and managed to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Plants are selected and managed to maintain optimal productivity and health."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Plants selected are adapted and suited."
      },
      {
        "concern": "Elevated water temperature",
        "score": -2,
        "label": "Slight to Moderate Worsening",
        "rationale": "Removal of shade-producing canopy along streams will lead to an increase in surface water temperature, especially during low flows."
      }
    ]
  },
  "649": {
    "name": "Structures for Wildlife",
    "unit": "no.",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Farmstead",
      "Developed Land",
      "Water",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Structure replaces or modifies a missing or deficient wildlife habitat component"
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Structure replaces or modifies a missing or deficient wildlife habitat component"
      }
    ]
  },
  "657": {
    "name": "Wetland Restoration",
    "unit": "ac.",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Water",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Re-establishment of abiotic conditions supports restoration of desired plant community helping to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Re-establishment of abiotic conditions supports restoration of a productive and healthy plant community."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Re-establishment of abiotic conditions supports restoration of a plant community that provides desired structure and compositions."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "The accumulation of organic matter and sediments sequester carbon. However, anaerobic conditions can promote the generation of methane."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Wetland systems will utilize dissolved nutrients and trap sediment-attached nutrients and organics."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Vegetation and anaerobic conditions trap heavy metals."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "System traps sediment."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "There may be potential to benefit wildlife dependent upon vegetation communities associated with wetland edges or wildlife dependent on wetlands for all or a portion of their lifecycle."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Benefit to wetland dependent aquatic organisms, as well as water quality and hydrologic benefits to stream dependent aquatic organisms."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Water ponding promotes growth of wetland vegetation and reduces decomposition of soil organic matter."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Pathogens are trapped in the wetland."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Provides temporary flood storage reducing flooding and ponding; design encourages controlled ponding/flooding"
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Any salts in surface runoff will be detained in the wetland. Some wetland plants may take up salts."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": ""
      },
      {
        "concern": "Objectionable Odor",
        "score": -1,
        "label": "Slight Worsening",
        "rationale": "Anaerobic conditions can promote the generation of hydrogen sulfide and other odorous compounds."
      }
    ]
  },
  "658": {
    "name": "Wetland Creation",
    "unit": "ac.",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Water",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Creation of abiotic conditions supports establishment of desired plant community helping to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Creation of abiotic conditions supports establishment of a productive and healthy plant community."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Creation of abiotic conditions supports establishment of a plant community that provides desired structure and compositions."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "The accumulation of organic matter and sediments sequester carbon. However, anaerobic conditions can promote the generation of methane."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Wetland systems will utilize dissolved nutrients and trap sediment-attached nutrients and organics."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Water ponding promotes growth of wetland vegetation and reduces decomposition of soil organic matter."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Vegetation and anaerobic conditions trap heavy metals."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "System traps sediment."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": ""
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "If creation of a wetland on land that was not historically wetland is not to the detriment of species present, there may be potential to benefit wildlife dependent upon vegetation communities associated with wetland edges or wildlife dependent on wetlands for all or a portion of their lifecycle."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "If creation of a wetland on land that was not historically wetland is not to the detriment of species present, there may be potential to benefit wetland dependent aquatic organisms, as well as water quality and hydrologic benefits to stream dependent aquatic organisms with creation of a wetland."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Pathogens are trapped in the wetland."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Provides temporary flood storage reducing flooding and ponding; design encourages controlled ponding/flooding"
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Any salts in surface runoff will be detained in the wetland. Some wetland plants may take up salts."
      },
      {
        "concern": "Objectionable Odor",
        "score": -1,
        "label": "Slight Worsening",
        "rationale": "Anaerobic conditions can promote the generation of hydrogen sulfide and other odorous compounds."
      },
      {
        "concern": "Seasonal High Water Table",
        "score": -1,
        "label": "Slight Worsening",
        "rationale": "Increases infiltration to subsurface water."
      }
    ]
  },
  "659": {
    "name": "Wetland Enhancement",
    "unit": "ac.",
    "landUses": [
      "Crop",
      "Forest",
      "Range",
      "Pasture",
      "Protected",
      "Water",
      "Other",
      "Associated Ag. Land"
    ],
    "effects": [
      {
        "concern": "Plant Pest Pressure",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Establishment of abiotic conditions supports enhancement of desired plant community helping to control undesired species."
      },
      {
        "concern": "Plant Productivity and Health",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Establishment of abiotic conditions supports enhancement of a productive and healthy plant community."
      },
      {
        "concern": "Plant Structure and Composition",
        "score": 4,
        "label": "Moderate to Substantial Improvement",
        "rationale": "Establishment of abiotic conditions supports enhancement of a plant community that provides desired structure and compositions."
      },
      {
        "concern": "Nutrients Transported to Surface Water",
        "score": 3,
        "label": "Moderate Improvement",
        "rationale": "Wetland systems will utilize dissolved nutrients and trap sediment-attached nutrients and organics."
      },
      {
        "concern": "Petroleum, Heavy Metals and Other Pollutants Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "Vegetation and anaerobic conditions trap heavy metals."
      },
      {
        "concern": "Sediment Transported to Surface Water",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "System traps sediment."
      },
      {
        "concern": "Terrestrial Habitat for Wildlife and Invertebrates",
        "score": 2,
        "label": "Slight to Moderate Improvement",
        "rationale": "There may be potential to benefit wildlife dependent upon vegetation communities associated with wetland edges or wildlife dependent on wetlands for all or a portion of their lifecycle."
      },
      {
        "concern": "Aquatic Habitat for Fish and other Organisms",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Benefit to wetland dependent aquatic organisms, as well as water quality and hydrologic benefits to stream dependent aquatic organisms, though there is potential to decrease habitat for some nontarget wildlife."
      },
      {
        "concern": "Emissions of Greenhouse Gasses - GHGs",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The accumulation of organic matter and sediments sequester carbon. However, anaerobic conditions can promote the generation of methane."
      },
      {
        "concern": "Nutrients Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action traps nutrients and organics which are broken down and used by wetland plants."
      },
      {
        "concern": "Organic Matter Depletion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Water ponding promotes growth of wetland vegetation and reduces decomposition of soil organic matter."
      },
      {
        "concern": "Pathogens and Chemicals from Manure, Bio-solids or Compost Applications Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Pathogens are trapped in the wetland."
      },
      {
        "concern": "Pesticides Transported to Groundwater",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Pesticides Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "The action captures pesticide residues and facilitates their degradation."
      },
      {
        "concern": "Ponding and Flooding",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Provides temporary flood storage reducing flooding and ponding; design encourages controlled ponding/flooding"
      },
      {
        "concern": "Salts Transported to Surface Water",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": "Any salts in surface runoff will be detained in the wetland. Some wetland plants may take up salts."
      },
      {
        "concern": "Surface Water Depletion",
        "score": 1,
        "label": "Slight Improvement",
        "rationale": ""
      },
      {
        "concern": "Objectionable Odor",
        "score": -1,
        "label": "Slight Worsening",
        "rationale": "Anaerobic conditions can promote the generation of hydrogen sulfide and other odorous compounds."
      }
    ]
  }
};
