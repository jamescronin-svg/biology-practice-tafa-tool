// FY2027 National CAPP Values (00N-CRP-R excluded)
const CAPP_LAND_USES = [
  "Crop",
  "Pasture",
  "Range",
  "Forest",
  "Associated Ag Land",
  "Developed Land",
  "Farmstead",
  "Other Rural Land",
  "Water"
];

const CAPP_DATA = {
  "390": {
    "name": "Riparian Herbaceous Cover",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Basic Riparian Herbaceous Cover; Plant a relatively narrow strip between crop and a riparian forest buffer or stream edge with stiff-stemmed grasses and / or perennial forbs to help slow water and trap nutrients as well as address any existing underground drainage in the area.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 15,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 20,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 25,
              "Pasture": 20,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 20,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 20,
              "Pasture": 30,
              "Range": 0,
              "Forest": 30,
              "Associated Ag Land": 40,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Basic Riparian Herbaceous Cover; Plant a relatively narrow strip between crop and a riparian forest buffer or stream edge with stiff-stemmed grasses and / or perennial forbs to help slow water and trap nutrients as well as address any existing underground drainage in the area.",
        "title": "Basic Riparian Herbaceous Cover; Plant a relatively narrow strip between crop and a riparian forest buffer or stream edge with stiff-stemmed grasses and / or perennial forbs to help slow water and trap nutrients as well as address any existing underground drainage in the area.",
        "description": "Basic Riparian Herbaceous Cover; Plant a relatively narrow strip between crop and a riparian forest buffer or stream edge with stiff-stemmed grasses and / or perennial forbs to help slow water and trap nutrients as well as address any existing underground drainage in the area."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Riparian Herbaceous Cover Designed for Fish and Wildlife; Plant a relatively wide strip in the transitional zone between upland and stream habitats with diverse, native vegetation including cool and warm season grasses, forbs and wildflowers with varying bloom times to provide food, connectivity and / or escape or thermal cover for wildlife.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 25,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 25,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Riparian Herbaceous Cover Designed for Fish and Wildlife; Plant a relatively wide strip in the transitional zone between upland and stream habitats with diverse, native vegetation including cool and warm season grasses, forbs and wildflowers with varying bloom times to provide food, connectivity and / or escape or thermal cover for wildlife.",
        "title": "Riparian Herbaceous Cover Designed for Fish and Wildlife; Plant a relatively wide strip in the transitional zone between upland and stream habitats with diverse, native vegetation including cool and warm season grasses, forbs and wildflowers with varying bloom times to provide food, connectivity and / or escape or thermal cover for wildlife.",
        "description": "Riparian Herbaceous Cover Designed for Fish and Wildlife; Plant a relatively wide strip in the transitional zone between upland and stream habitats with diverse, native vegetation including cool and warm season grasses, forbs and wildflowers with varying bloom times to provide food, connectivity and / or escape or thermal cover for wildlife."
      },
      {
        "narrativeCode": "02N",
        "narrative": "Increase width of existing riparian herbaceous cover to improve the efficacy of the herbaceous cover in addressing identified resource concerns.",
        "concerns": [
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Increase width of existing riparian herbaceous cover to improve the efficacy of the herbaceous cover in addressing identified resource concerns.",
        "title": "Increase width of existing riparian herbaceous cover to improve the efficacy of the herbaceous cover in addressing identified resource concerns.",
        "description": "Increase width of existing riparian herbaceous cover to improve the efficacy of the herbaceous cover in addressing identified resource concerns."
      },
      {
        "narrativeCode": "03N",
        "narrative": "Increase width of existing riparian herbaceous cover to improve the efficacy of the herbaceous cover in addressing identified resource concerns",
        "concerns": [
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "03N",
        "label": "Increase width of existing riparian herbaceous cover to improve the efficacy of the herbaceous cover in addressing identified resource concerns",
        "title": "Increase width of existing riparian herbaceous cover to improve the efficacy of the herbaceous cover in addressing identified resource concerns",
        "description": "Increase width of existing riparian herbaceous cover to improve the efficacy of the herbaceous cover in addressing identified resource concerns"
      }
    ]
  },
  "391": {
    "name": "Riparian Forest Buffer",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Riparian Forest Buffer - Establish, restore or enhance woody plant communities located adjacent to watercourses or water bodies.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 75,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 30,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to groundwater)",
            "component": "Nonpoint pathogen loss to groundwater",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to surface water)",
            "component": "Nonpoint pathogen surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 40,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          }
        ],
        "code": "00N",
        "label": "Riparian Forest Buffer - Establish, restore or enhance woody plant communities located adjacent to watercourses or water bodies.",
        "title": "Riparian Forest Buffer - Establish, restore or enhance woody plant communities located adjacent to watercourses or water bodies.",
        "description": "Riparian Forest Buffer - Establish, restore or enhance woody plant communities located adjacent to watercourses or water bodies."
      },
      {
        "narrativeCode": "03N",
        "narrative": "Increase existing riparian forest buffer width and or length.",
        "concerns": [
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "03N",
        "label": "Increase existing riparian forest buffer width and or length.",
        "title": "Increase existing riparian forest buffer width and or length.",
        "description": "Increase existing riparian forest buffer width and or length."
      }
    ]
  },
  "395": {
    "name": "Stream Habitat Improvement",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Floodplain and Riparian Habitat Improvement - Improve floodplain & riparian habitat through structural, vegetative and/or management activities.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          }
        ],
        "code": "00N",
        "label": "Floodplain and Riparian Habitat Improvement - Improve floodplain & riparian habitat through structural, vegetative and/or management activities.",
        "title": "Floodplain and Riparian Habitat Improvement - Improve floodplain & riparian habitat through structural, vegetative and/or management activities.",
        "description": "Floodplain and Riparian Habitat Improvement - Improve floodplain & riparian habitat through structural, vegetative and/or management activities."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Instream Habitat Improvement - Improve instream habitat through structural and/or management activities.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          }
        ],
        "code": "01N",
        "label": "Instream Habitat Improvement - Improve instream habitat through structural and/or management activities.",
        "title": "Instream Habitat Improvement - Improve instream habitat through structural and/or management activities.",
        "description": "Instream Habitat Improvement - Improve instream habitat through structural and/or management activities."
      }
    ]
  },
  "396": {
    "name": "Aquatic Organism Passage",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "General Aquatic Organism Passage - Improve or provide passage for aquatic organisms by modifying or removing barriers that restrict or impede movement of aquatic organisms.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 20
            }
          }
        ],
        "code": "00N",
        "label": "General Aquatic Organism Passage - Improve or provide passage for aquatic organisms by modifying or removing barriers that restrict or impede movement of aquatic organisms.",
        "title": "General Aquatic Organism Passage - Improve or provide passage for aquatic organisms by modifying or removing barriers that restrict or impede movement of aquatic organisms.",
        "description": "General Aquatic Organism Passage - Improve or provide passage for aquatic organisms by modifying or removing barriers that restrict or impede movement of aquatic organisms."
      }
    ]
  },
  "397": {
    "name": "Aquaculture Pond",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "General Aquaculture Pond - Provide a favorable aquatic environment for producing, growing, and harvesting aquaculture crops including fish, mollusks, crustaceans, and aquatic plants.",
        "concerns": [
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "General Aquaculture Pond - Provide a favorable aquatic environment for producing, growing, and harvesting aquaculture crops including fish, mollusks, crustaceans, and aquatic plants.",
        "title": "General Aquaculture Pond - Provide a favorable aquatic environment for producing, growing, and harvesting aquaculture crops including fish, mollusks, crustaceans, and aquatic plants.",
        "description": "General Aquaculture Pond - Provide a favorable aquatic environment for producing, growing, and harvesting aquaculture crops including fish, mollusks, crustaceans, and aquatic plants."
      }
    ]
  },
  "398": {
    "name": "Fish Raceway or Tank",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "General Fish Raceway/Tank - Manage a channel or tank with a continuous water flow to provide suitable temperature and  water quality for dependable, high-density fish production.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "General Fish Raceway/Tank - Manage a channel or tank with a continuous water flow to provide suitable temperature and  water quality for dependable, high-density fish production.",
        "title": "General Fish Raceway/Tank - Manage a channel or tank with a continuous water flow to provide suitable temperature and  water quality for dependable, high-density fish production.",
        "description": "General Fish Raceway/Tank - Manage a channel or tank with a continuous water flow to provide suitable temperature and  water quality for dependable, high-density fish production."
      }
    ]
  },
  "399": {
    "name": "Fishpond Management",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Manage water and provide favorable habitat for aquatic and terrestrial organisms.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 0,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 0,
              "Farmstead": 40,
              "Other Rural Land": 0,
              "Water": 40
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 20,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 5
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Manage water and provide favorable habitat for aquatic and terrestrial organisms.",
        "title": "Manage water and provide favorable habitat for aquatic and terrestrial organisms.",
        "description": "Manage water and provide favorable habitat for aquatic and terrestrial organisms."
      }
    ]
  },
  "400": {
    "name": "Bivalve Aquaculture Gear and Biofouling Control",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "General Bivalve Aquaculture Gear and Biofouling Control - Implement actions that reduce, clean or remove biofouling organisms and other waste from bivalve production areas while minimizing environmental risk.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 40,
              "Developed Land": 0,
              "Farmstead": 40,
              "Other Rural Land": 0,
              "Water": 40
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "General Bivalve Aquaculture Gear and Biofouling Control - Implement actions that reduce, clean or remove biofouling organisms and other waste from bivalve production areas while minimizing environmental risk.",
        "title": "General Bivalve Aquaculture Gear and Biofouling Control - Implement actions that reduce, clean or remove biofouling organisms and other waste from bivalve production areas while minimizing environmental risk.",
        "description": "General Bivalve Aquaculture Gear and Biofouling Control - Implement actions that reduce, clean or remove biofouling organisms and other waste from bivalve production areas while minimizing environmental risk."
      }
    ]
  },
  "420": {
    "name": "Wildlife Habitat Planting",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Wildlife Habitat Planting - Establish wildlife habitat by planting herbaceous vegetation or shrubs when wildlife habitat evaluation indicates a benefit in altering the current vegetative conditions (species diversity, richness, structure and pattern).  Implementation will meet minimum NRCS planning criteria of '50' percent of the habitat potential for the species of concern'' as identified in a State-approved habitat evaluation protocol (e.g., Wildlife Habitat Evaluation Guide).",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 10,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 75,
              "Pasture": 75,
              "Range": 75,
              "Forest": 75,
              "Associated Ag Land": 75,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Wildlife Habitat Planting - Establish wildlife habitat by planting herbaceous vegetation or shrubs when wildlife habitat evaluation indicates a benefit in altering the current vegetative conditions (species diversity, richness, structure and pattern).  Implementation will meet minimum NRCS planning criteria of '50' percent of the habitat potential for the species of concern'' as identified in a State-approved habitat evaluation protocol (e.g., Wildlife Habitat Evaluation Guide).",
        "title": "Wildlife Habitat Planting - Establish wildlife habitat by planting herbaceous vegetation or shrubs when wildlife habitat evaluation indicates a benefit in altering the current vegetative conditions (species diversity, richness, structure and pattern).  Implementation will meet minimum NRCS planning criteria of '50' percent of the habitat potential for the species of concern'' as identified in a State-approved habitat evaluation protocol (e.g., Wildlife Habitat Evaluation Guide).",
        "description": "Wildlife Habitat Planting - Establish wildlife habitat by planting herbaceous vegetation or shrubs when wildlife habitat evaluation indicates a benefit in altering the current vegetative conditions (species diversity, richness, structure and pattern).  Implementation will meet minimum NRCS planning criteria of '50' percent of the habitat potential for the species of concern'' as identified in a State-approved habitat evaluation protocol (e.g., Wildlife Habitat Evaluation Guide)."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Augmenting wildlife habitat on sites where there is existing habitat by inter-planting herbaceous vegetation or shrubs for species of concern considering  vegetation diversity, richness, structure and pattern.",
        "concerns": [
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Augmenting wildlife habitat on sites where there is existing habitat by inter-planting herbaceous vegetation or shrubs for species of concern considering  vegetation diversity, richness, structure and pattern.",
        "title": "Augmenting wildlife habitat on sites where there is existing habitat by inter-planting herbaceous vegetation or shrubs for species of concern considering  vegetation diversity, richness, structure and pattern.",
        "description": "Augmenting wildlife habitat on sites where there is existing habitat by inter-planting herbaceous vegetation or shrubs for species of concern considering  vegetation diversity, richness, structure and pattern."
      }
    ]
  },
  "422": {
    "name": "Hedgerow Planting",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Wildlife Hedgerow; Establish woody plants in a linear design to provide fish and wildlife habitat to include food, cover and corridors for terrestrial wildlife; enhanced pollen, nectar and nesting habitat for pollinators; food, cover and shade for aquatic organisms that lie in adjacent streams or water courses.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 30,
              "Pasture": 15,
              "Range": 15,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          }
        ],
        "code": "00N",
        "label": "Wildlife Hedgerow; Establish woody plants in a linear design to provide fish and wildlife habitat to include food, cover and corridors for terrestrial wildlife; enhanced pollen, nectar and nesting habitat for pollinators; food, cover and shade for aquatic organisms that lie in adjacent streams or water courses.",
        "title": "Wildlife Hedgerow; Establish woody plants in a linear design to provide fish and wildlife habitat to include food, cover and corridors for terrestrial wildlife; enhanced pollen, nectar and nesting habitat for pollinators; food, cover and shade for aquatic organisms that lie in adjacent streams or water courses.",
        "description": "Wildlife Hedgerow; Establish woody plants in a linear design to provide fish and wildlife habitat to include food, cover and corridors for terrestrial wildlife; enhanced pollen, nectar and nesting habitat for pollinators; food, cover and shade for aquatic organisms that lie in adjacent streams or water courses."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Beetle Bank; Establish grasses and / or woody plants on a mound constructed in a linear design to provide shelter and overwintering habitat for predaceous and beneficial invertebrates as a component of integrated pest management.",
        "concerns": [
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Beetle Bank; Establish grasses and / or woody plants on a mound constructed in a linear design to provide shelter and overwintering habitat for predaceous and beneficial invertebrates as a component of integrated pest management.",
        "title": "Beetle Bank; Establish grasses and / or woody plants on a mound constructed in a linear design to provide shelter and overwintering habitat for predaceous and beneficial invertebrates as a component of integrated pest management.",
        "description": "Beetle Bank; Establish grasses and / or woody plants on a mound constructed in a linear design to provide shelter and overwintering habitat for predaceous and beneficial invertebrates as a component of integrated pest management."
      },
      {
        "narrativeCode": "02N",
        "narrative": "Hedgerow Screen; Establish woody plants and / or tall grasses in a linear design to block residues associated with an agricultural operation.",
        "concerns": [
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 30,
              "Pasture": 15,
              "Range": 15,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Objectionable odor)",
            "component": "Odor - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Objectionable odor)",
            "component": "Odor - nitrogen fertilizer",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from field operations",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from unpaved roads",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - nitrogen fertilizer",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - pesticide drift",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - nitrogen fertilizer",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Hedgerow Screen; Establish woody plants and / or tall grasses in a linear design to block residues associated with an agricultural operation.",
        "title": "Hedgerow Screen; Establish woody plants and / or tall grasses in a linear design to block residues associated with an agricultural operation.",
        "description": "Hedgerow Screen; Establish woody plants and / or tall grasses in a linear design to block residues associated with an agricultural operation."
      }
    ]
  },
  "578": {
    "name": "Stream Crossing",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Access to Land - Provide a stabilized area or structure constructed across a stream to provide access to another land unit for livestock operations, grazing, cropping, or haying.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from domestic animals standing in surface water",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Access to Land - Provide a stabilized area or structure constructed across a stream to provide access to another land unit for livestock operations, grazing, cropping, or haying.",
        "title": "Access to Land - Provide a stabilized area or structure constructed across a stream to provide access to another land unit for livestock operations, grazing, cropping, or haying.",
        "description": "Access to Land - Provide a stabilized area or structure constructed across a stream to provide access to another land unit for livestock operations, grazing, cropping, or haying."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Access to Land - Provide a stabilized area or structure constructed across a stream to provide access to another land unit for non livestock operations.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Access to Land - Provide a stabilized area or structure constructed across a stream to provide access to another land unit for non livestock operations.",
        "title": "Access to Land - Provide a stabilized area or structure constructed across a stream to provide access to another land unit for non livestock operations.",
        "description": "Access to Land - Provide a stabilized area or structure constructed across a stream to provide access to another land unit for non livestock operations."
      },
      {
        "narrativeCode": "02N",
        "narrative": "Consolidate existing stream crossings to reduce impacts to stream habitat.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Consolidate existing stream crossings to reduce impacts to stream habitat.",
        "title": "Consolidate existing stream crossings to reduce impacts to stream habitat.",
        "description": "Consolidate existing stream crossings to reduce impacts to stream habitat."
      }
    ]
  },
  "614": {
    "name": "Watering Facility",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Install a watering facility to provide drinking water for livestock or wildlife.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from domestic animals standing in surface water",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of farming/ranching practices and field operations)",
            "component": "Energy efficiency of farming/ranching practices and field operations",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 20,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 15,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Install a watering facility to provide drinking water for livestock or wildlife.",
        "title": "Install a watering facility to provide drinking water for livestock or wildlife.",
        "description": "Install a watering facility to provide drinking water for livestock or wildlife."
      }
    ]
  },
  "643": {
    "name": "Restoration of Rare or Declining Natural Communities",
    "narratives": [
      {
        "narrativeCode": "01N",
        "narrative": "Restoration of streams and associated floodplains using low-tech structures (such as beaver dam analogs or other stick-and-stone structures) to kick-start natural ecological and hydrologic processes required for maintenance of healthy and functioning streams and associated floodplains.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 5
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Restoration of streams and associated floodplains using low-tech structures (such as beaver dam analogs or other stick-and-stone structures) to kick-start natural ecological and hydrologic processes required for maintenance of healthy and functioning streams and associated floodplains.",
        "title": "Restoration of streams and associated floodplains using low-tech structures (such as beaver dam analogs or other stick-and-stone structures) to kick-start natural ecological and hydrologic processes required for maintenance of healthy and functioning streams and associated floodplains.",
        "description": "Restoration of streams and associated floodplains using low-tech structures (such as beaver dam analogs or other stick-and-stone structures) to kick-start natural ecological and hydrologic processes required for maintenance of healthy and functioning streams and associated floodplains."
      },
      {
        "narrativeCode": "02N",
        "narrative": "Restoration of an oyster reef on shallow subtidal, subaqueous soils without harvest.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 40,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 40,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 40
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          }
        ],
        "code": "02N",
        "label": "Restoration of an oyster reef on shallow subtidal, subaqueous soils without harvest.",
        "title": "Restoration of an oyster reef on shallow subtidal, subaqueous soils without harvest.",
        "description": "Restoration of an oyster reef on shallow subtidal, subaqueous soils without harvest."
      },
      {
        "narrativeCode": "00N",
        "narrative": "Reestablish abiotic (physical and chemical) and biotic (biological) conditions necessary to support rare or declining natural assemblages of native plants and animals in situations where it is not possible to meet target conditions solely through implementation of annual management actions such as prescribed burning, prescribed grazing, forest stand improvement, or pest management.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 50
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 20,
              "Forest": 30,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 20,
              "Forest": 40,
              "Associated Ag Land": 30,
              "Developed Land": 50,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Reestablish abiotic (physical and chemical) and biotic (biological) conditions necessary to support rare or declining natural assemblages of native plants and animals in situations where it is not possible to meet target conditions solely through implementation of annual management actions such as prescribed burning, prescribed grazing, forest stand improvement, or pest management.",
        "title": "Reestablish abiotic (physical and chemical) and biotic (biological) conditions necessary to support rare or declining natural assemblages of native plants and animals in situations where it is not possible to meet target conditions solely through implementation of annual management actions such as prescribed burning, prescribed grazing, forest stand improvement, or pest management.",
        "description": "Reestablish abiotic (physical and chemical) and biotic (biological) conditions necessary to support rare or declining natural assemblages of native plants and animals in situations where it is not possible to meet target conditions solely through implementation of annual management actions such as prescribed burning, prescribed grazing, forest stand improvement, or pest management."
      }
    ]
  },
  "645": {
    "name": "Wildlife Habitat Management",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Enable movement and / or provide food and cover to sustain wildlife that inhabit uplands.",
        "concerns": [
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Enable movement and / or provide food and cover to sustain wildlife that inhabit uplands.",
        "title": "Enable movement and / or provide food and cover to sustain wildlife that inhabit uplands.",
        "description": "Enable movement and / or provide food and cover to sustain wildlife that inhabit uplands."
      },
      {
        "narrativeCode": "01N",
        "narrative": "High - Enable movement and / or provide food and cover to sustain wildlife that inhabit uplands. Application of this practice will exceed and improve upon minimum planning criteria for wildlife habitat wildlife habitat; improvement is required even if wildlife habitat evaluation score already exceeds planning criteria.",
        "concerns": [
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "High - Enable movement and / or provide food and cover to sustain wildlife that inhabit uplands. Application of this practice will exceed and improve upon minimum planning criteria for wildlife habitat wildlife habitat; improvement is required even if wildlife habitat evaluation score already exceeds planning criteria.",
        "title": "High - Enable movement and / or provide food and cover to sustain wildlife that inhabit uplands. Application of this practice will exceed and improve upon minimum planning criteria for wildlife habitat wildlife habitat; improvement is required even if wildlife habitat evaluation score already exceeds planning criteria.",
        "description": "High - Enable movement and / or provide food and cover to sustain wildlife that inhabit uplands. Application of this practice will exceed and improve upon minimum planning criteria for wildlife habitat wildlife habitat; improvement is required even if wildlife habitat evaluation score already exceeds planning criteria."
      }
    ]
  },
  "646": {
    "name": "Seasonal Water Management for Wildlife",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Shallow Water Habitat - Inundate lands to provide habitat for fish and / or wildlife such as shorebirds, waterfowl, wading birds, mammals, fish, reptiles, amphibians and other species that require shallow water for at least a part of their life cycle. Implementation is on lands where water can be impounded or regulated by diking, excavating, ditching and /or flooding and on floodplain areas that provide refuge habitats for native fish during high flow periods.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 10,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Shallow Water Habitat - Inundate lands to provide habitat for fish and / or wildlife such as shorebirds, waterfowl, wading birds, mammals, fish, reptiles, amphibians and other species that require shallow water for at least a part of their life cycle. Implementation is on lands where water can be impounded or regulated by diking, excavating, ditching and /or flooding and on floodplain areas that provide refuge habitats for native fish during high flow periods.",
        "title": "Shallow Water Habitat - Inundate lands to provide habitat for fish and / or wildlife such as shorebirds, waterfowl, wading birds, mammals, fish, reptiles, amphibians and other species that require shallow water for at least a part of their life cycle. Implementation is on lands where water can be impounded or regulated by diking, excavating, ditching and /or flooding and on floodplain areas that provide refuge habitats for native fish during high flow periods.",
        "description": "Shallow Water Habitat - Inundate lands to provide habitat for fish and / or wildlife such as shorebirds, waterfowl, wading birds, mammals, fish, reptiles, amphibians and other species that require shallow water for at least a part of their life cycle. Implementation is on lands where water can be impounded or regulated by diking, excavating, ditching and /or flooding and on floodplain areas that provide refuge habitats for native fish during high flow periods."
      }
    ]
  },
  "647": {
    "name": "Early Successional Habitat Development/Management",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Early Successional Habitat - Manage plant succession to develop and maintain early successional habitat that benefits desired wildlife and / or natural communities.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 40
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 5,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Early Successional Habitat - Manage plant succession to develop and maintain early successional habitat that benefits desired wildlife and / or natural communities.",
        "title": "Early Successional Habitat - Manage plant succession to develop and maintain early successional habitat that benefits desired wildlife and / or natural communities.",
        "description": "Early Successional Habitat - Manage plant succession to develop and maintain early successional habitat that benefits desired wildlife and / or natural communities."
      }
    ]
  },
  "649": {
    "name": "Structures for Wildlife",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Structures for Wildlife - Install a structure to replace or modify a missing or deficient wildlife habitat component.  This includes installing structures to provide loafing, escape, nesting, rearing, roosting, perching and / or basking habitat and modification of existing structures to minimize the risks of injury or mortality to wildlife.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Structures for Wildlife - Install a structure to replace or modify a missing or deficient wildlife habitat component.  This includes installing structures to provide loafing, escape, nesting, rearing, roosting, perching and / or basking habitat and modification of existing structures to minimize the risks of injury or mortality to wildlife.",
        "title": "Structures for Wildlife - Install a structure to replace or modify a missing or deficient wildlife habitat component.  This includes installing structures to provide loafing, escape, nesting, rearing, roosting, perching and / or basking habitat and modification of existing structures to minimize the risks of injury or mortality to wildlife.",
        "description": "Structures for Wildlife - Install a structure to replace or modify a missing or deficient wildlife habitat component.  This includes installing structures to provide loafing, escape, nesting, rearing, roosting, perching and / or basking habitat and modification of existing structures to minimize the risks of injury or mortality to wildlife."
      }
    ]
  },
  "657": {
    "name": "Wetland Restoration",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Restoration - Restore the abiotic factors of a former or degraded wetland where the hydrology or soils have been altered to provide wildlife habitat or address another resource concern.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 90,
              "Pasture": 90,
              "Range": 90,
              "Forest": 50,
              "Associated Ag Land": 90,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 25,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 30,
              "Developed Land": 25,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 20,
              "Pasture": 15,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 20,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 20,
              "Pasture": 15,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 20,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Subsidence)",
            "component": "Subsidence",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          }
        ],
        "code": "00N",
        "label": "Restoration - Restore the abiotic factors of a former or degraded wetland where the hydrology or soils have been altered to provide wildlife habitat or address another resource concern.",
        "title": "Restoration - Restore the abiotic factors of a former or degraded wetland where the hydrology or soils have been altered to provide wildlife habitat or address another resource concern.",
        "description": "Restoration - Restore the abiotic factors of a former or degraded wetland where the hydrology or soils have been altered to provide wildlife habitat or address another resource concern."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Restoration of the wetland hydrology on temperate or boreal histosols that have been previously drained.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 90,
              "Pasture": 90,
              "Range": 90,
              "Forest": 50,
              "Associated Ag Land": 90,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 25,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 30,
              "Developed Land": 25,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 20,
              "Pasture": 15,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 20,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 20,
              "Pasture": 15,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 20,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Subsidence)",
            "component": "Subsidence",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Restoration of the wetland hydrology on temperate or boreal histosols that have been previously drained.",
        "title": "Restoration of the wetland hydrology on temperate or boreal histosols that have been previously drained.",
        "description": "Restoration of the wetland hydrology on temperate or boreal histosols that have been previously drained."
      }
    ]
  },
  "658": {
    "name": "Wetland Creation",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Creation - Establish wetland hydrology, hydrophytic vegetation, and desired wetland functions on a site that is capable of supporting wetland characteristics and was historically a non-wetland.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 90,
              "Pasture": 90,
              "Range": 90,
              "Forest": 50,
              "Associated Ag Land": 90,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 25,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 30,
              "Developed Land": 25,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 20,
              "Pasture": 15,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 20,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 20,
              "Pasture": 15,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 20,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 10,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Creation - Establish wetland hydrology, hydrophytic vegetation, and desired wetland functions on a site that is capable of supporting wetland characteristics and was historically a non-wetland.",
        "title": "Creation - Establish wetland hydrology, hydrophytic vegetation, and desired wetland functions on a site that is capable of supporting wetland characteristics and was historically a non-wetland.",
        "description": "Creation - Establish wetland hydrology, hydrophytic vegetation, and desired wetland functions on a site that is capable of supporting wetland characteristics and was historically a non-wetland."
      }
    ]
  },
  "659": {
    "name": "Wetland Enhancement",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Enhancement - Augment wetland functions beyond the original natural conditions on a former, degraded, or naturally functioning wetland site to increase the capacity of specific wetland functions.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 25,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Subsidence)",
            "component": "Subsidence",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 40
            }
          }
        ],
        "code": "00N",
        "label": "Enhancement - Augment wetland functions beyond the original natural conditions on a former, degraded, or naturally functioning wetland site to increase the capacity of specific wetland functions.",
        "title": "Enhancement - Augment wetland functions beyond the original natural conditions on a former, degraded, or naturally functioning wetland site to increase the capacity of specific wetland functions.",
        "description": "Enhancement - Augment wetland functions beyond the original natural conditions on a former, degraded, or naturally functioning wetland site to increase the capacity of specific wetland functions."
      }
    ]
  },
  "311": {
    "name": "Alley Cropping",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Alley Cropping - Plant trees and/or shrubs in row(s) with agronomic, horticultural crops or forages growing in the alleys.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 30,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Objectionable odor)",
            "component": "Odor - nitrogen fertilizer",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - pesticide drift",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Alley Cropping - Plant trees and/or shrubs in row(s) with agronomic, horticultural crops or forages growing in the alleys.",
        "title": "Alley Cropping - Plant trees and/or shrubs in row(s) with agronomic, horticultural crops or forages growing in the alleys.",
        "description": "Alley Cropping - Plant trees and/or shrubs in row(s) with agronomic, horticultural crops or forages growing in the alleys."
      }
    ]
  },
  "314": {
    "name": "Brush Management",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Brush Management - Remove woody (nonherbaceous or succulent) vegetation including invasive and noxious species using mechanical, chemical and biological methods; either alone or in combination. Brush management will be applied in a manner to achieve the desired control of the target woody species and protection of desired species.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 30
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 15,
              "Range": 15,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 5,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 20,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 15,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 5,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 20,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Brush Management - Remove woody (nonherbaceous or succulent) vegetation including invasive and noxious species using mechanical, chemical and biological methods; either alone or in combination. Brush management will be applied in a manner to achieve the desired control of the target woody species and protection of desired species.",
        "title": "Brush Management - Remove woody (nonherbaceous or succulent) vegetation including invasive and noxious species using mechanical, chemical and biological methods; either alone or in combination. Brush management will be applied in a manner to achieve the desired control of the target woody species and protection of desired species.",
        "description": "Brush Management - Remove woody (nonherbaceous or succulent) vegetation including invasive and noxious species using mechanical, chemical and biological methods; either alone or in combination. Brush management will be applied in a manner to achieve the desired control of the target woody species and protection of desired species."
      },
      {
        "narrativeCode": "03N",
        "narrative": "Remove woody (non-herbaceous and succulent) invasive vegetation to maintain or enhance deep rooted native perennial grass and forb communities, in arid regions, leaving treated woody material onsite to mitigate above ground carbon loss.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 10,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 30
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 5,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 15,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 5,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 20,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 15,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 5,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 20,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "03N",
        "label": "Remove woody (non-herbaceous and succulent) invasive vegetation to maintain or enhance deep rooted native perennial grass and forb communities, in arid regions, leaving treated woody material onsite to mitigate above ground carbon loss.",
        "title": "Remove woody (non-herbaceous and succulent) invasive vegetation to maintain or enhance deep rooted native perennial grass and forb communities, in arid regions, leaving treated woody material onsite to mitigate above ground carbon loss.",
        "description": "Remove woody (non-herbaceous and succulent) invasive vegetation to maintain or enhance deep rooted native perennial grass and forb communities, in arid regions, leaving treated woody material onsite to mitigate above ground carbon loss."
      }
    ]
  },
  "315": {
    "name": "Herbaceous Weed Treatment",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Herbaceous Weed Treatment - Remove or treat herbaceous weeds including invasive, noxious and prohibited plants using chemical, biological or mechanical methods, either alone or in combination to meet management objectives.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 30
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 15,
              "Forest": 20,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Herbaceous Weed Treatment - Remove or treat herbaceous weeds including invasive, noxious and prohibited plants using chemical, biological or mechanical methods, either alone or in combination to meet management objectives.",
        "title": "Herbaceous Weed Treatment - Remove or treat herbaceous weeds including invasive, noxious and prohibited plants using chemical, biological or mechanical methods, either alone or in combination to meet management objectives.",
        "description": "Herbaceous Weed Treatment - Remove or treat herbaceous weeds including invasive, noxious and prohibited plants using chemical, biological or mechanical methods, either alone or in combination to meet management objectives."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Remove or treat herbaceous weeds to release desired deep rooted perennial grass and forb species.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 30
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 20,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 15,
              "Forest": 20,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Remove or treat herbaceous weeds to release desired deep rooted perennial grass and forb species.",
        "title": "Remove or treat herbaceous weeds to release desired deep rooted perennial grass and forb species.",
        "description": "Remove or treat herbaceous weeds to release desired deep rooted perennial grass and forb species."
      }
    ]
  },
  "327": {
    "name": "Conservation Cover",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Establish and or maintain permanent vegetation which provides adequate plant cover to meet desired use.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 0,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 0,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 90,
              "Pasture": 90,
              "Range": 90,
              "Forest": 90,
              "Associated Ag Land": 90,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 0,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to surface water)",
            "component": "Nonpoint pathogen surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 0,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 90,
              "Pasture": 90,
              "Range": 90,
              "Forest": 90,
              "Associated Ag Land": 90,
              "Developed Land": 0,
              "Farmstead": 90,
              "Other Rural Land": 90,
              "Water": 0
            }
          },
          {
            "category": "Water (Salt losses to water)",
            "concern": "Water Quality (Salts transported to groundwater)",
            "component": "Salt loss to groundwater",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Salt losses to water)",
            "concern": "Water Quality (Salts transported to surface water)",
            "component": "Salt loss to surface water",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 80,
              "Pasture": 50,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 80,
              "Pasture": 15,
              "Range": 0,
              "Forest": 45,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 50,
              "Farmstead": 0,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 80,
              "Pasture": 15,
              "Range": 0,
              "Forest": 45,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Establish and or maintain permanent vegetation which provides adequate plant cover to meet desired use.",
        "title": "Establish and or maintain permanent vegetation which provides adequate plant cover to meet desired use.",
        "description": "Establish and or maintain permanent vegetation which provides adequate plant cover to meet desired use."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Establish permanent vegetation that includes a diverse mix of legumes, forbs and grasses and may include trees and shrubs.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 0,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 75,
              "Pasture": 75,
              "Range": 75,
              "Forest": 75,
              "Associated Ag Land": 75,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 0,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 75,
              "Pasture": 75,
              "Range": 75,
              "Forest": 75,
              "Associated Ag Land": 75,
              "Developed Land": 0,
              "Farmstead": 75,
              "Other Rural Land": 75,
              "Water": 0
            }
          },
          {
            "category": "Water (Salt losses to water)",
            "concern": "Water Quality (Salts transported to groundwater)",
            "component": "Salt loss to groundwater",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 15
            }
          },
          {
            "category": "Water (Salt losses to water)",
            "concern": "Water Quality (Salts transported to surface water)",
            "component": "Salt loss to surface water",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 15
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 60,
              "Pasture": 50,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 40,
              "Pasture": 15,
              "Range": 15,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 40,
              "Pasture": 15,
              "Range": 15,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Establish permanent vegetation that includes a diverse mix of legumes, forbs and grasses and may include trees and shrubs.",
        "title": "Establish permanent vegetation that includes a diverse mix of legumes, forbs and grasses and may include trees and shrubs.",
        "description": "Establish permanent vegetation that includes a diverse mix of legumes, forbs and grasses and may include trees and shrubs."
      }
    ]
  },
  "338": {
    "name": "Prescribed Burning",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Prescribed Burning - Conduct a prescribed burn according to a prescribed burn plan in order to meet management objectives.",
        "concerns": [
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 15,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - open burning",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 5,
              "Pasture": 20,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 5,
              "Developed Land": 10,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 5,
              "Developed Land": 10,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - open burning",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - open burning",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 20,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 5,
              "Pasture": 20,
              "Range": 40,
              "Forest": 50,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Prescribed Burning - Conduct a prescribed burn according to a prescribed burn plan in order to meet management objectives.",
        "title": "Prescribed Burning - Conduct a prescribed burn according to a prescribed burn plan in order to meet management objectives.",
        "description": "Prescribed Burning - Conduct a prescribed burn according to a prescribed burn plan in order to meet management objectives."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Conducting a prescribed burn on a forested ecosystem with the purpose of reducing wildfire hazards in an area with increased risk of wildfire.",
        "concerns": [
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 25,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 30,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Conducting a prescribed burn on a forested ecosystem with the purpose of reducing wildfire hazards in an area with increased risk of wildfire.",
        "title": "Conducting a prescribed burn on a forested ecosystem with the purpose of reducing wildfire hazards in an area with increased risk of wildfire.",
        "description": "Conducting a prescribed burn on a forested ecosystem with the purpose of reducing wildfire hazards in an area with increased risk of wildfire."
      }
    ]
  },
  "340": {
    "name": "Cover Crop",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Basic cover crop- Planting grasses, legumes, and/or forbs for seasonal vegetative cover- post harvest of the cash crop- to address natural resource concerns.\u00a0 Termination of the cover crop is timed to reduce delay of planting the next cash crop.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 10,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 10,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 10,
              "Farmstead": 15,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 15,
              "Farmstead": 20,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - pesticides VOCs",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 15,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from field operations",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - pesticide drift",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Basic cover crop- Planting grasses, legumes, and/or forbs for seasonal vegetative cover- post harvest of the cash crop- to address natural resource concerns.\u00a0 Termination of the cover crop is timed to reduce delay of planting the next cash crop.",
        "title": "Basic cover crop- Planting grasses, legumes, and/or forbs for seasonal vegetative cover- post harvest of the cash crop- to address natural resource concerns.\u00a0 Termination of the cover crop is timed to reduce delay of planting the next cash crop.",
        "description": "Basic cover crop- Planting grasses, legumes, and/or forbs for seasonal vegetative cover- post harvest of the cash crop- to address natural resource concerns.\u00a0 Termination of the cover crop is timed to reduce delay of planting the next cash crop."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Longer growth- Seasonal planting of grasses, legumes, and/or forbs.\u00a0 Cover crop species or mix are selected to allow plant establishment and growth as early as possible or at fall harvest of cash crop.\u00a0 Termination in the spring allows more plant growth as close as possible to the termination date by zone following the termination guidelines.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 15,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 15,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 35,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 30,
              "Pasture": 0,
              "Range": 0,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 15,
              "Farmstead": 20,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 15,
              "Farmstead": 20,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 10,
              "Farmstead": 15,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 10,
              "Farmstead": 15,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - pesticides VOCs",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from field operations",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - pesticide drift",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 15,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Longer growth- Seasonal planting of grasses, legumes, and/or forbs.\u00a0 Cover crop species or mix are selected to allow plant establishment and growth as early as possible or at fall harvest of cash crop.\u00a0 Termination in the spring allows more plant growth as close as possible to the termination date by zone following the termination guidelines.",
        "title": "Longer growth- Seasonal planting of grasses, legumes, and/or forbs.\u00a0 Cover crop species or mix are selected to allow plant establishment and growth as early as possible or at fall harvest of cash crop.\u00a0 Termination in the spring allows more plant growth as close as possible to the termination date by zone following the termination guidelines.",
        "description": "Longer growth- Seasonal planting of grasses, legumes, and/or forbs.\u00a0 Cover crop species or mix are selected to allow plant establishment and growth as early as possible or at fall harvest of cash crop.\u00a0 Termination in the spring allows more plant growth as close as possible to the termination date by zone following the termination guidelines."
      }
    ]
  },
  "342": {
    "name": "Critical Area Planting",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Stabilize sites - Establish permanent vegetation on sites known to have high erosion rates or conditions that prevent the establishment of vegetation with normal seed/planting methods.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 40,
              "Pasture": 20,
              "Range": 30,
              "Forest": 10,
              "Associated Ag Land": 15,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 90,
              "Pasture": 90,
              "Range": 90,
              "Forest": 90,
              "Associated Ag Land": 90,
              "Developed Land": 0,
              "Farmstead": 90,
              "Other Rural Land": 90,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 30,
              "Associated Ag Land": 40,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 30,
              "Associated Ag Land": 40,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 30,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Stabilize sites - Establish permanent vegetation on sites known to have high erosion rates or conditions that prevent the establishment of vegetation with normal seed/planting methods.",
        "title": "Stabilize sites - Establish permanent vegetation on sites known to have high erosion rates or conditions that prevent the establishment of vegetation with normal seed/planting methods.",
        "description": "Stabilize sites - Establish permanent vegetation on sites known to have high erosion rates or conditions that prevent the establishment of vegetation with normal seed/planting methods."
      }
    ]
  },
  "356": {
    "name": "Dike and Levee",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Dike - Construct an earthen embankment to either keep water off the landscape and protect land and infrastructure from flooding, or to retain water on the landscape for wetlands, fish and wildlife, or irrigation and drainage water management.",
        "concerns": [
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 2,
              "Associated Ag Land": 2,
              "Developed Land": 2,
              "Farmstead": 2,
              "Other Rural Land": 2,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 2,
              "Associated Ag Land": 2,
              "Developed Land": 2,
              "Farmstead": 2,
              "Other Rural Land": 2,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Dike - Construct an earthen embankment to either keep water off the landscape and protect land and infrastructure from flooding, or to retain water on the landscape for wetlands, fish and wildlife, or irrigation and drainage water management.",
        "title": "Dike - Construct an earthen embankment to either keep water off the landscape and protect land and infrastructure from flooding, or to retain water on the landscape for wetlands, fish and wildlife, or irrigation and drainage water management.",
        "description": "Dike - Construct an earthen embankment to either keep water off the landscape and protect land and infrastructure from flooding, or to retain water on the landscape for wetlands, fish and wildlife, or irrigation and drainage water management."
      }
    ]
  },
  "362": {
    "name": "Diversion",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Reduce Erosion - Construct a channel generally across the slope with a supporting ridge on the lower side to reduce erosion and runoff on crop, urban or developing areas and at construction or mining sites.",
        "concerns": [
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 10,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Reduce Erosion - Construct a channel generally across the slope with a supporting ridge on the lower side to reduce erosion and runoff on crop, urban or developing areas and at construction or mining sites.",
        "title": "Reduce Erosion - Construct a channel generally across the slope with a supporting ridge on the lower side to reduce erosion and runoff on crop, urban or developing areas and at construction or mining sites.",
        "description": "Reduce Erosion - Construct a channel generally across the slope with a supporting ridge on the lower side to reduce erosion and runoff on crop, urban or developing areas and at construction or mining sites."
      },
      {
        "narrativeCode": "02N",
        "narrative": "Collect Water - Construct a channel generally across the slope with a supporting ridge on the lower side to collect or direct water for storage, water-spreading, water-harvesting systems, or supplement water management.",
        "concerns": [
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Collect Water - Construct a channel generally across the slope with a supporting ridge on the lower side to collect or direct water for storage, water-spreading, water-harvesting systems, or supplement water management.",
        "title": "Collect Water - Construct a channel generally across the slope with a supporting ridge on the lower side to collect or direct water for storage, water-spreading, water-harvesting systems, or supplement water management.",
        "description": "Collect Water - Construct a channel generally across the slope with a supporting ridge on the lower side to collect or direct water for storage, water-spreading, water-harvesting systems, or supplement water management."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Intercept Flow - Construct a channel generally across the slope with a supporting ridge on the lower side to intercept surface and shallow subsurface flow.",
        "concerns": [
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 10,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Intercept Flow - Construct a channel generally across the slope with a supporting ridge on the lower side to intercept surface and shallow subsurface flow.",
        "title": "Intercept Flow - Construct a channel generally across the slope with a supporting ridge on the lower side to intercept surface and shallow subsurface flow.",
        "description": "Intercept Flow - Construct a channel generally across the slope with a supporting ridge on the lower side to intercept surface and shallow subsurface flow."
      },
      {
        "narrativeCode": "03N",
        "narrative": "Divert WQ Contaminants - Construct a channel generally across the slope with a supporting ridge on the lower side to divert concentrated and nonpoint source of nutrients, pesticides or pathogens.",
        "concerns": [
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen effluent from domestic animal confinement, including milkhouse waste and silage leachate",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from domestic animal confinement, including milkhouse waste and silage leachate",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 2,
              "Associated Ag Land": 2,
              "Developed Land": 2,
              "Farmstead": 2,
              "Other Rural Land": 2,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 2,
              "Associated Ag Land": 2,
              "Developed Land": 2,
              "Farmstead": 2,
              "Other Rural Land": 2,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 10,
              "Water": 0
            }
          }
        ],
        "code": "03N",
        "label": "Divert WQ Contaminants - Construct a channel generally across the slope with a supporting ridge on the lower side to divert concentrated and nonpoint source of nutrients, pesticides or pathogens.",
        "title": "Divert WQ Contaminants - Construct a channel generally across the slope with a supporting ridge on the lower side to divert concentrated and nonpoint source of nutrients, pesticides or pathogens.",
        "description": "Divert WQ Contaminants - Construct a channel generally across the slope with a supporting ridge on the lower side to divert concentrated and nonpoint source of nutrients, pesticides or pathogens."
      }
    ]
  },
  "378": {
    "name": "Pond",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Pond - Create a water impoundment by constructing an embankment, excavating a dugout or by a combination of both.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 20,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Pond - Create a water impoundment by constructing an embankment, excavating a dugout or by a combination of both.",
        "title": "Pond - Create a water impoundment by constructing an embankment, excavating a dugout or by a combination of both.",
        "description": "Pond - Create a water impoundment by constructing an embankment, excavating a dugout or by a combination of both."
      }
    ]
  },
  "380": {
    "name": "Windbreak/Shelterbelt Establishment",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Establishment - Plant trees/shrubs in linear configurations to meet conservation objectives.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of farming/ranching practices and field operations)",
            "component": "Energy efficiency of farming/ranching practices and field operations",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 75,
              "Pasture": 75,
              "Range": 75,
              "Forest": 0,
              "Associated Ag Land": 75,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock shelter)",
            "component": "Inadequate livestock shelter",
            "scores": {
              "Crop": 5,
              "Pasture": 30,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 20,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 2,
              "Range": 0,
              "Forest": 2,
              "Associated Ag Land": 2,
              "Developed Land": 2,
              "Farmstead": 2,
              "Other Rural Land": 2,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 30,
              "Pasture": 15,
              "Range": 15,
              "Forest": 0,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 10,
              "Range": 10,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 2,
              "Range": 0,
              "Forest": 2,
              "Associated Ag Land": 2,
              "Developed Land": 2,
              "Farmstead": 2,
              "Other Rural Land": 2,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Objectionable odor)",
            "component": "Odor - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Objectionable odor)",
            "component": "Odor - nitrogen fertilizer",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from field operations",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from unpaved roads",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - pesticide drift",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Establishment - Plant trees/shrubs in linear configurations to meet conservation objectives.",
        "title": "Establishment - Plant trees/shrubs in linear configurations to meet conservation objectives.",
        "description": "Establishment - Plant trees/shrubs in linear configurations to meet conservation objectives."
      }
    ]
  },
  "382": {
    "name": "Fence",
    "narratives": [
      {
        "narrativeCode": "03N",
        "narrative": "Establish a virtual fence system for controlling the movement of livestock. Follow manufacturer\u2019s guidance for virtual fence collar and base station and/or cell tower.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from domestic animals standing in surface water",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "03N",
        "label": "Establish a virtual fence system for controlling the movement of livestock. Follow manufacturer\u2019s guidance for virtual fence collar and base station and/or cell tower.",
        "title": "Establish a virtual fence system for controlling the movement of livestock. Follow manufacturer\u2019s guidance for virtual fence collar and base station and/or cell tower.",
        "description": "Establish a virtual fence system for controlling the movement of livestock. Follow manufacturer\u2019s guidance for virtual fence collar and base station and/or cell tower."
      },
      {
        "narrativeCode": "00N",
        "narrative": "Fence - Install fence to meet management objectives.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from domestic animals standing in surface water",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Fence - Install fence to meet management objectives.",
        "title": "Fence - Install fence to meet management objectives.",
        "description": "Fence - Install fence to meet management objectives."
      },
      {
        "narrativeCode": "04N",
        "narrative": "Implement retrofits to existing, functioning fence to reach a higher level of conservation.",
        "concerns": [
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "04N",
        "label": "Implement retrofits to existing, functioning fence to reach a higher level of conservation.",
        "title": "Implement retrofits to existing, functioning fence to reach a higher level of conservation.",
        "description": "Implement retrofits to existing, functioning fence to reach a higher level of conservation."
      }
    ]
  },
  "384": {
    "name": "Woody Residue Treatment",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "On-site Retention - Treat woody biomass from management or a natural disturbance. Woody biomass is retained on-site.",
        "concerns": [
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 30,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 20,
              "Forest": 30,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "On-site Retention - Treat woody biomass from management or a natural disturbance. Woody biomass is retained on-site.",
        "title": "On-site Retention - Treat woody biomass from management or a natural disturbance. Woody biomass is retained on-site.",
        "description": "On-site Retention - Treat woody biomass from management or a natural disturbance. Woody biomass is retained on-site."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Off-site Removal - Treat woody biomass from management or a natural disturbance. Woody biomass is removed off-site.",
        "concerns": [
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 30,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 0,
              "Farmstead": 40,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 20,
              "Forest": 40,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Off-site Removal - Treat woody biomass from management or a natural disturbance. Woody biomass is removed off-site.",
        "title": "Off-site Removal - Treat woody biomass from management or a natural disturbance. Woody biomass is removed off-site.",
        "description": "Off-site Removal - Treat woody biomass from management or a natural disturbance. Woody biomass is removed off-site."
      },
      {
        "narrativeCode": "02N",
        "narrative": "Utilize woody residue to create biochar for use within the operation.",
        "concerns": [
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - open burning",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Utilize woody residue to create biochar for use within the operation.",
        "title": "Utilize woody residue to create biochar for use within the operation.",
        "description": "Utilize woody residue to create biochar for use within the operation."
      }
    ]
  },
  "386": {
    "name": "Field Border",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Establish or expand strips of permanent vegetation at the edge of or around the perimeter of a field.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to surface water)",
            "component": "Nonpoint pathogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - pesticide drift",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Establish or expand strips of permanent vegetation at the edge of or around the perimeter of a field.",
        "title": "Establish or expand strips of permanent vegetation at the edge of or around the perimeter of a field.",
        "description": "Establish or expand strips of permanent vegetation at the edge of or around the perimeter of a field."
      }
    ]
  },
  "393": {
    "name": "Filter Strip",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Establish permanent herbaceous vegetation installed immediately downslope from the source area of contaminants to remove contaminants from overland flow.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 10,
              "Range": 0,
              "Forest": 4,
              "Associated Ag Land": 4,
              "Developed Land": 4,
              "Farmstead": 4,
              "Other Rural Land": 4,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to surface water)",
            "component": "Nonpoint pathogen surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 15,
              "Range": 0,
              "Forest": 8,
              "Associated Ag Land": 8,
              "Developed Land": 8,
              "Farmstead": 8,
              "Other Rural Land": 8,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Establish permanent herbaceous vegetation installed immediately downslope from the source area of contaminants to remove contaminants from overland flow.",
        "title": "Establish permanent herbaceous vegetation installed immediately downslope from the source area of contaminants to remove contaminants from overland flow.",
        "description": "Establish permanent herbaceous vegetation installed immediately downslope from the source area of contaminants to remove contaminants from overland flow."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Resource conditions require wider flow through lengths to trap suspended and dissolved contaminants. Establish permanent herbaceous vegetation immediately downslope from the source area of contaminants.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 20,
              "Pasture": 10,
              "Range": 0,
              "Forest": 4,
              "Associated Ag Land": 4,
              "Developed Land": 4,
              "Farmstead": 4,
              "Other Rural Land": 4,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to surface water)",
            "component": "Nonpoint pathogen surface loss",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 25,
              "Pasture": 15,
              "Range": 0,
              "Forest": 8,
              "Associated Ag Land": 8,
              "Developed Land": 8,
              "Farmstead": 8,
              "Other Rural Land": 8,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Resource conditions require wider flow through lengths to trap suspended and dissolved contaminants. Establish permanent herbaceous vegetation immediately downslope from the source area of contaminants.",
        "title": "Resource conditions require wider flow through lengths to trap suspended and dissolved contaminants. Establish permanent herbaceous vegetation immediately downslope from the source area of contaminants.",
        "description": "Resource conditions require wider flow through lengths to trap suspended and dissolved contaminants. Establish permanent herbaceous vegetation immediately downslope from the source area of contaminants."
      }
    ]
  },
  "394": {
    "name": "Firebreak",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Firebreak \u2013 Establish bare ground or vegetation to manage or control fire.",
        "concerns": [
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - open burning",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - open burning",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - open burning",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 20,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Firebreak \u2013 Establish bare ground or vegetation to manage or control fire.",
        "title": "Firebreak \u2013 Establish bare ground or vegetation to manage or control fire.",
        "description": "Firebreak \u2013 Establish bare ground or vegetation to manage or control fire."
      }
    ]
  },
  "410": {
    "name": "Grade Stabilization Structure",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Stabilization - Install a structure to control the grade in natural or constructed channels.",
        "concerns": [
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 2,
              "Associated Ag Land": 2,
              "Developed Land": 2,
              "Farmstead": 2,
              "Other Rural Land": 2,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 2,
              "Associated Ag Land": 2,
              "Developed Land": 2,
              "Farmstead": 2,
              "Other Rural Land": 2,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Stabilization - Install a structure to control the grade in natural or constructed channels.",
        "title": "Stabilization - Install a structure to control the grade in natural or constructed channels.",
        "description": "Stabilization - Install a structure to control the grade in natural or constructed channels."
      }
    ]
  },
  "430": {
    "name": "Irrigation Pipeline",
    "narratives": [
      {
        "narrativeCode": "01N",
        "narrative": "Replacement of an earthen channel that is supplied by pumping water with a closed conduit, resulting in enhanced conveyance efficiency and reduced fossil energy use.",
        "concerns": [
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 55,
              "Pasture": 55,
              "Range": 55,
              "Forest": 55,
              "Associated Ag Land": 55,
              "Developed Land": 0,
              "Farmstead": 55,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Salt losses to water)",
            "concern": "Water Quality (Salts transported to groundwater)",
            "component": "Salt loss to groundwater",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Replacement of an earthen channel that is supplied by pumping water with a closed conduit, resulting in enhanced conveyance efficiency and reduced fossil energy use.",
        "title": "Replacement of an earthen channel that is supplied by pumping water with a closed conduit, resulting in enhanced conveyance efficiency and reduced fossil energy use.",
        "description": "Replacement of an earthen channel that is supplied by pumping water with a closed conduit, resulting in enhanced conveyance efficiency and reduced fossil energy use."
      },
      {
        "narrativeCode": "00N",
        "narrative": "Irrigation pipeline - Install a pipeline and appurtenances to convey water for storage or application, reduce energy use, or develop renewable energy systems as part of an irrigation water system.",
        "concerns": [
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 55,
              "Pasture": 55,
              "Range": 55,
              "Forest": 55,
              "Associated Ag Land": 55,
              "Developed Land": 0,
              "Farmstead": 55,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Salt losses to water)",
            "concern": "Water Quality (Salts transported to groundwater)",
            "component": "Salt loss to groundwater",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Irrigation pipeline - Install a pipeline and appurtenances to convey water for storage or application, reduce energy use, or develop renewable energy systems as part of an irrigation water system.",
        "title": "Irrigation pipeline - Install a pipeline and appurtenances to convey water for storage or application, reduce energy use, or develop renewable energy systems as part of an irrigation water system.",
        "description": "Irrigation pipeline - Install a pipeline and appurtenances to convey water for storage or application, reduce energy use, or develop renewable energy systems as part of an irrigation water system."
      }
    ]
  },
  "441": {
    "name": "Irrigation System, Microirrigation",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Microirrigation system - Install an irrigation system for frequent, efficient, and uniform application of small quantities of water on or below the soil surface: as drops, tiny streams, or miniature spray through emitters or applicators placed along a water delivery line.",
        "concerns": [
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 55,
              "Pasture": 55,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Salt losses to water)",
            "concern": "Water Quality (Salts transported to groundwater)",
            "component": "Salt loss to groundwater",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Microirrigation system - Install an irrigation system for frequent, efficient, and uniform application of small quantities of water on or below the soil surface: as drops, tiny streams, or miniature spray through emitters or applicators placed along a water delivery line.",
        "title": "Microirrigation system - Install an irrigation system for frequent, efficient, and uniform application of small quantities of water on or below the soil surface: as drops, tiny streams, or miniature spray through emitters or applicators placed along a water delivery line.",
        "description": "Microirrigation system - Install an irrigation system for frequent, efficient, and uniform application of small quantities of water on or below the soil surface: as drops, tiny streams, or miniature spray through emitters or applicators placed along a water delivery line."
      },
      {
        "narrativeCode": "02N",
        "narrative": "Switching from higher to lower pressure irrigation system, resulting in enhanced application efficiency and reduced fossil fuel energy use.",
        "concerns": [
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 55,
              "Pasture": 55,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Salt losses to water)",
            "concern": "Water Quality (Salts transported to groundwater)",
            "component": "Salt loss to groundwater",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Switching from higher to lower pressure irrigation system, resulting in enhanced application efficiency and reduced fossil fuel energy use.",
        "title": "Switching from higher to lower pressure irrigation system, resulting in enhanced application efficiency and reduced fossil fuel energy use.",
        "description": "Switching from higher to lower pressure irrigation system, resulting in enhanced application efficiency and reduced fossil fuel energy use."
      }
    ]
  },
  "472": {
    "name": "Access Control",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Temporary Exclusion - Exclude animals, people, vehicles, and/or equipment to achieve and maintain desired resource conditions.",
        "concerns": [
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from domestic animals standing in surface water",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 15,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from unpaved roads",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Temporary Exclusion - Exclude animals, people, vehicles, and/or equipment to achieve and maintain desired resource conditions.",
        "title": "Temporary Exclusion - Exclude animals, people, vehicles, and/or equipment to achieve and maintain desired resource conditions.",
        "description": "Temporary Exclusion - Exclude animals, people, vehicles, and/or equipment to achieve and maintain desired resource conditions."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Permanent Exclusion - Exclude animals, people, vehicles, and/or equipment to achieve and maintain desired resource conditions.",
        "concerns": [
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from domestic animals standing in surface water",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to groundwater)",
            "component": "Nonpoint pathogen loss to groundwater",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to surface water)",
            "component": "Nonpoint pathogen surface loss",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 10,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 20,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from unpaved roads",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Permanent Exclusion - Exclude animals, people, vehicles, and/or equipment to achieve and maintain desired resource conditions.",
        "title": "Permanent Exclusion - Exclude animals, people, vehicles, and/or equipment to achieve and maintain desired resource conditions.",
        "description": "Permanent Exclusion - Exclude animals, people, vehicles, and/or equipment to achieve and maintain desired resource conditions."
      }
    ]
  },
  "484": {
    "name": "Mulching",
    "narratives": [
      {
        "narrativeCode": "03N",
        "narrative": "Plastic and Biodegradable Synthetic Material - Apply to provide full or partial soil coverage.",
        "concerns": [
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          }
        ],
        "code": "03N",
        "label": "Plastic and Biodegradable Synthetic Material - Apply to provide full or partial soil coverage.",
        "title": "Plastic and Biodegradable Synthetic Material - Apply to provide full or partial soil coverage.",
        "description": "Plastic and Biodegradable Synthetic Material - Apply to provide full or partial soil coverage."
      },
      {
        "narrativeCode": "00N",
        "narrative": "Natural Material - Apply plant based mulch materials for row or bed coverage.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 3,
              "Associated Ag Land": 3,
              "Developed Land": 3,
              "Farmstead": 3,
              "Other Rural Land": 3,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 3,
              "Associated Ag Land": 3,
              "Developed Land": 3,
              "Farmstead": 3,
              "Other Rural Land": 3,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 40,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Natural Material - Apply plant based mulch materials for row or bed coverage.",
        "title": "Natural Material - Apply plant based mulch materials for row or bed coverage.",
        "description": "Natural Material - Apply plant based mulch materials for row or bed coverage."
      },
      {
        "narrativeCode": "02N",
        "narrative": "Natural Material - Apply only natural mulch materials for full or partial soil coverage.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 3,
              "Associated Ag Land": 3,
              "Developed Land": 3,
              "Farmstead": 3,
              "Other Rural Land": 3,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 3,
              "Associated Ag Land": 3,
              "Developed Land": 3,
              "Farmstead": 3,
              "Other Rural Land": 3,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from unpaved roads",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - open burning",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 40,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Natural Material - Apply only natural mulch materials for full or partial soil coverage.",
        "title": "Natural Material - Apply only natural mulch materials for full or partial soil coverage.",
        "description": "Natural Material - Apply only natural mulch materials for full or partial soil coverage."
      }
    ]
  },
  "490": {
    "name": "Tree/Shrub Site Preparation",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Site Preparation - Treat area to support establishment of woody plant species.",
        "concerns": [
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 30,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 20,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Site Preparation - Treat area to support establishment of woody plant species.",
        "title": "Site Preparation - Treat area to support establishment of woody plant species.",
        "description": "Site Preparation - Treat area to support establishment of woody plant species."
      }
    ]
  },
  "512": {
    "name": "Pasture and Hay Planting",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Forage Planting - Establish adapted and/or compatible species, varieties, or cultivars of herbaceous species suitable for pasture, hay or biomass production to meet management objectives.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 15,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 25,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 10,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 75,
              "Pasture": 75,
              "Range": 0,
              "Forest": 75,
              "Associated Ag Land": 75,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 10,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 10,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 75,
              "Pasture": 75,
              "Range": 0,
              "Forest": 75,
              "Associated Ag Land": 75,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 40,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 40,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Forage Planting - Establish adapted and/or compatible species, varieties, or cultivars of herbaceous species suitable for pasture, hay or biomass production to meet management objectives.",
        "title": "Forage Planting - Establish adapted and/or compatible species, varieties, or cultivars of herbaceous species suitable for pasture, hay or biomass production to meet management objectives.",
        "description": "Forage Planting - Establish adapted and/or compatible species, varieties, or cultivars of herbaceous species suitable for pasture, hay or biomass production to meet management objectives."
      },
      {
        "narrativeCode": "02N",
        "narrative": "Interseed species for diversification of an existing stand to achieve a higher level of conservation.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 20,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 15,
              "Pasture": 35,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 80,
              "Pasture": 80,
              "Range": 0,
              "Forest": 80,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 15,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 15,
              "Pasture": 25,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 75,
              "Pasture": 75,
              "Range": 0,
              "Forest": 75,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 40,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 10,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 40,
              "Pasture": 30,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Interseed species for diversification of an existing stand to achieve a higher level of conservation.",
        "title": "Interseed species for diversification of an existing stand to achieve a higher level of conservation.",
        "description": "Interseed species for diversification of an existing stand to achieve a higher level of conservation."
      }
    ]
  },
  "516": {
    "name": "Livestock Pipeline",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Livestock Pipeline - Install a pipeline to convey water for livestock or wildlife.",
        "concerns": [
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 60,
              "Pasture": 60,
              "Range": 60,
              "Forest": 60,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 60,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 20,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Livestock Pipeline - Install a pipeline to convey water for livestock or wildlife.",
        "title": "Livestock Pipeline - Install a pipeline to convey water for livestock or wildlife.",
        "description": "Livestock Pipeline - Install a pipeline to convey water for livestock or wildlife."
      }
    ]
  },
  "520": {
    "name": "Pond Sealing or Lining, Compacted Soil Treatment",
    "narratives": [
      {
        "narrativeCode": "02N",
        "narrative": "Compacted Soil Lining Petroleum - Install a compacted soil liner in a constructed containment impoundment.",
        "concerns": [
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Petroleum, heavy metals and other pollutants transported to groundwater)",
            "component": "Petroleum and other pollutant contaminants to groundwater",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Compacted Soil Lining Petroleum - Install a compacted soil liner in a constructed containment impoundment.",
        "title": "Compacted Soil Lining Petroleum - Install a compacted soil liner in a constructed containment impoundment.",
        "description": "Compacted Soil Lining Petroleum - Install a compacted soil liner in a constructed containment impoundment."
      },
      {
        "narrativeCode": "00N",
        "narrative": "Compacted Soil Lining Fresh Water - Install a compacted soil liner in a constructed fresh water impoundment.",
        "concerns": [
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 20,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Compacted Soil Lining Fresh Water - Install a compacted soil liner in a constructed fresh water impoundment.",
        "title": "Compacted Soil Lining Fresh Water - Install a compacted soil liner in a constructed fresh water impoundment.",
        "description": "Compacted Soil Lining Fresh Water - Install a compacted soil liner in a constructed fresh water impoundment."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Compacted Soil Lining Waste Water - Install a compacted soil liner in a constructed waste water impoundment.",
        "concerns": [
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from domestic animal confinement, including milkhouse waste and silage leachate",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from storage and handling of manure, compost, biosolids or non-ag food waste",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Petroleum, heavy metals and other pollutants transported to groundwater)",
            "component": "Mine waste remediation - groundwater",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Compacted Soil Lining Waste Water - Install a compacted soil liner in a constructed waste water impoundment.",
        "title": "Compacted Soil Lining Waste Water - Install a compacted soil liner in a constructed waste water impoundment.",
        "description": "Compacted Soil Lining Waste Water - Install a compacted soil liner in a constructed waste water impoundment."
      }
    ]
  },
  "521": {
    "name": "Pond Sealing or Lining, Geomembrane or Geosynthetic Clay Liner",
    "narratives": [
      {
        "narrativeCode": "02N",
        "narrative": "Add Liner to EXISTING Waste storage - Install a geomembrane or geoclay liner in an EXISTING constructed waste water impoundment.",
        "concerns": [
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from domestic animal confinement, including milkhouse waste and silage leachate",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from storage and handling of manure, compost, biosolids or non-ag food waste",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Add Liner to EXISTING Waste storage - Install a geomembrane or geoclay liner in an EXISTING constructed waste water impoundment.",
        "title": "Add Liner to EXISTING Waste storage - Install a geomembrane or geoclay liner in an EXISTING constructed waste water impoundment.",
        "description": "Add Liner to EXISTING Waste storage - Install a geomembrane or geoclay liner in an EXISTING constructed waste water impoundment."
      },
      {
        "narrativeCode": "00N",
        "narrative": "Pond Liner - Install a geomembrane or geosynthetic clay liner in a constructed fresh water impoundment.",
        "concerns": [
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 20,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Pond Liner - Install a geomembrane or geosynthetic clay liner in a constructed fresh water impoundment.",
        "title": "Pond Liner - Install a geomembrane or geosynthetic clay liner in a constructed fresh water impoundment.",
        "description": "Pond Liner - Install a geomembrane or geosynthetic clay liner in a constructed fresh water impoundment."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Liner Waste water - Install a geomembrane or geosynthetic clay liner in a constructed waste water impoundment.",
        "concerns": [
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from domestic animal confinement, including milkhouse waste and silage leachate",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from storage and handling of manure, compost, biosolids or non-ag food waste",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Petroleum, heavy metals and other pollutants transported to groundwater)",
            "component": "Mine waste remediation - groundwater",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Petroleum, heavy metals and other pollutants transported to surface water)",
            "component": "Mine waste remediation - surface water",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Liner Waste water - Install a geomembrane or geosynthetic clay liner in a constructed waste water impoundment.",
        "title": "Liner Waste water - Install a geomembrane or geosynthetic clay liner in a constructed waste water impoundment.",
        "description": "Liner Waste water - Install a geomembrane or geosynthetic clay liner in a constructed waste water impoundment."
      }
    ]
  },
  "528": {
    "name": "Prescribed Grazing",
    "narratives": [
      {
        "narrativeCode": "02N",
        "narrative": "Use a virtual fence system for controlling the movement of livestock. Follow manufacturer\u2019s guidance for virtual fence collar, base station, or cell tower.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 50,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 10,
              "Pasture": 30,
              "Range": 30,
              "Forest": 10,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 50,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from domestic animals standing in surface water",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 5,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 10,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 25,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to groundwater)",
            "component": "Nonpoint pathogen loss to groundwater",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to surface water)",
            "component": "Nonpoint pathogen surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 50,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 10,
              "Pasture": 30,
              "Range": 30,
              "Forest": 10,
              "Associated Ag Land": 15,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 10,
              "Pasture": 20,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 5,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 50,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 5,
              "Pasture": 30,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "02N",
        "label": "Use a virtual fence system for controlling the movement of livestock. Follow manufacturer\u2019s guidance for virtual fence collar, base station, or cell tower.",
        "title": "Use a virtual fence system for controlling the movement of livestock. Follow manufacturer\u2019s guidance for virtual fence collar, base station, or cell tower.",
        "description": "Use a virtual fence system for controlling the movement of livestock. Follow manufacturer\u2019s guidance for virtual fence collar, base station, or cell tower."
      },
      {
        "narrativeCode": "00N",
        "narrative": "Manage vegetation with grazing and/or browsing animals with the intent to achieve specific ecological, economic and management objectives.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 50,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 10,
              "Pasture": 30,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 50,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from domestic animals standing in surface water",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 5,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 25,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to groundwater)",
            "component": "Nonpoint pathogen loss to groundwater",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to surface water)",
            "component": "Nonpoint pathogen surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 50,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 10,
              "Pasture": 30,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 10,
              "Pasture": 20,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 5,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 30,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 50,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 5,
              "Pasture": 30,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Manage vegetation with grazing and/or browsing animals with the intent to achieve specific ecological, economic and management objectives.",
        "title": "Manage vegetation with grazing and/or browsing animals with the intent to achieve specific ecological, economic and management objectives.",
        "description": "Manage vegetation with grazing and/or browsing animals with the intent to achieve specific ecological, economic and management objectives."
      },
      {
        "narrativeCode": "03N",
        "narrative": "Utilize results from grazing monitoring and/or onsite evaluation tools to implement grazing management.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 50,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 10,
              "Pasture": 30,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 55,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from domestic animals standing in surface water",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 40,
              "Forest": 35,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 35,
              "Pasture": 35,
              "Range": 35,
              "Forest": 35,
              "Associated Ag Land": 35,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 25,
              "Range": 25,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 25,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to groundwater)",
            "component": "Nonpoint pathogen loss to groundwater",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to surface water)",
            "component": "Nonpoint pathogen surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 55,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 20,
              "Pasture": 40,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 20,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 15,
              "Pasture": 30,
              "Range": 35,
              "Forest": 45,
              "Associated Ag Land": 5,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 40,
              "Range": 35,
              "Forest": 45,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 55,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 15,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 0,
              "Pasture": 25,
              "Range": 35,
              "Forest": 35,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 10,
              "Pasture": 35,
              "Range": 35,
              "Forest": 25,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "03N",
        "label": "Utilize results from grazing monitoring and/or onsite evaluation tools to implement grazing management.",
        "title": "Utilize results from grazing monitoring and/or onsite evaluation tools to implement grazing management.",
        "description": "Utilize results from grazing monitoring and/or onsite evaluation tools to implement grazing management."
      },
      {
        "narrativeCode": "04N",
        "narrative": "Implement Advanced Grazing Management-AGM.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 10,
              "Pasture": 40,
              "Range": 55,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 15,
              "Pasture": 35,
              "Range": 35,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 55,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from domestic animals standing in surface water",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 0,
              "Pasture": 25,
              "Range": 30,
              "Forest": 25,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 20,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 10,
              "Pasture": 35,
              "Range": 35,
              "Forest": 35,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 35,
              "Pasture": 35,
              "Range": 35,
              "Forest": 35,
              "Associated Ag Land": 35,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 25,
              "Range": 25,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 30,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to groundwater)",
            "component": "Nonpoint pathogen loss to groundwater",
            "scores": {
              "Crop": 35,
              "Pasture": 35,
              "Range": 35,
              "Forest": 35,
              "Associated Ag Land": 35,
              "Developed Land": 0,
              "Farmstead": 35,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Pathogens and chemicals from manure, biosolids or compost applications transported to surface water)",
            "component": "Nonpoint pathogen surface loss",
            "scores": {
              "Crop": 35,
              "Pasture": 35,
              "Range": 35,
              "Forest": 35,
              "Associated Ag Land": 35,
              "Developed Land": 0,
              "Farmstead": 35,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 15,
              "Range": 15,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 15,
              "Range": 15,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 55,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 15,
              "Pasture": 35,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 15,
              "Pasture": 25,
              "Range": 35,
              "Forest": 45,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 35,
              "Range": 35,
              "Forest": 45,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 15,
              "Pasture": 40,
              "Range": 55,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 0,
              "Pasture": 25,
              "Range": 35,
              "Forest": 35,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 10,
              "Pasture": 35,
              "Range": 35,
              "Forest": 25,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 20,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "04N",
        "label": "Implement Advanced Grazing Management-AGM.",
        "title": "Implement Advanced Grazing Management-AGM.",
        "description": "Implement Advanced Grazing Management-AGM."
      }
    ]
  },
  "533": {
    "name": "Pumping Plant",
    "narratives": [
      {
        "narrativeCode": "02N",
        "narrative": "Replace or retrofit existing pump for higher efficiency.",
        "concerns": [
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 70,
              "Pasture": 70,
              "Range": 70,
              "Forest": 70,
              "Associated Ag Land": 70,
              "Developed Land": 0,
              "Farmstead": 70,
              "Other Rural Land": 0,
              "Water": 70
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - diesel engines",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - diesel engines",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - diesel engines",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          }
        ],
        "code": "02N",
        "label": "Replace or retrofit existing pump for higher efficiency.",
        "title": "Replace or retrofit existing pump for higher efficiency.",
        "description": "Replace or retrofit existing pump for higher efficiency."
      },
      {
        "narrativeCode": "00N",
        "narrative": "Pumping plant facility - Install a pumping facility that delivers water at a designed pressure and flow rate for irrigation, watering facilities, wetlands, fire protection, removal of excessive subsurface or surface water, provide efficient use of water on irrigated land, transfer animal waste as part of a manure transfer system.",
        "concerns": [
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - diesel engines",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - non-diesel engine combustion equipment",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - diesel engines",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - non-diesel engine combustion equipment",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - diesel engines",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of airborne reactive nitrogen)",
            "component": "Reactive nitrogen - nitrogen fertilizer",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          }
        ],
        "code": "00N",
        "label": "Pumping plant facility - Install a pumping facility that delivers water at a designed pressure and flow rate for irrigation, watering facilities, wetlands, fire protection, removal of excessive subsurface or surface water, provide efficient use of water on irrigated land, transfer animal waste as part of a manure transfer system.",
        "title": "Pumping plant facility - Install a pumping facility that delivers water at a designed pressure and flow rate for irrigation, watering facilities, wetlands, fire protection, removal of excessive subsurface or surface water, provide efficient use of water on irrigated land, transfer animal waste as part of a manure transfer system.",
        "description": "Pumping plant facility - Install a pumping facility that delivers water at a designed pressure and flow rate for irrigation, watering facilities, wetlands, fire protection, removal of excessive subsurface or surface water, provide efficient use of water on irrigated land, transfer animal waste as part of a manure transfer system."
      }
    ]
  },
  "550": {
    "name": "Range Planting",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Range Planting - Establish adapted and/or compatible species to meet management objectives.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 25,
              "Pasture": 0,
              "Range": 35,
              "Forest": 0,
              "Associated Ag Land": 30,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 50,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 10,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 15,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 50,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 20,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 35,
              "Pasture": 0,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 30,
              "Pasture": 0,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 35,
              "Pasture": 0,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Range Planting - Establish adapted and/or compatible species to meet management objectives.",
        "title": "Range Planting - Establish adapted and/or compatible species to meet management objectives.",
        "description": "Range Planting - Establish adapted and/or compatible species to meet management objectives."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Establish adapted and/or compatible species to reach a higher level of conservation.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 35,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Concentration of salts or other chemicals)",
            "component": "Concentration of salts or other chemicals",
            "scores": {
              "Crop": 30,
              "Pasture": 0,
              "Range": 40,
              "Forest": 0,
              "Associated Ag Land": 35,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 35,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 35,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 50,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 0,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 0,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 35,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 15,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 20,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 35,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 50,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 40,
              "Pasture": 0,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 35,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 40,
              "Pasture": 0,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 40,
              "Pasture": 0,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Establish adapted and/or compatible species to reach a higher level of conservation.",
        "title": "Establish adapted and/or compatible species to reach a higher level of conservation.",
        "description": "Establish adapted and/or compatible species to reach a higher level of conservation."
      }
    ]
  },
  "561": {
    "name": "Heavy Use Area Protection",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Stabilization - Stabilize or protect an intensively used area.",
        "concerns": [
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 30,
              "Range": 0,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen effluent from domestic animal confinement, including milkhouse waste and silage leachate",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from domestic animal confinement, including milkhouse waste and silage leachate",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from storage and handling of manure, compost, biosolids or non-ag food waste",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - confined animal activities",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from unpaved roads",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 5,
              "Farmstead": 15,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Stabilization - Stabilize or protect an intensively used area.",
        "title": "Stabilization - Stabilize or protect an intensively used area.",
        "description": "Stabilization - Stabilize or protect an intensively used area."
      }
    ]
  },
  "575": {
    "name": "Trails and Walkways",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Trail or Walkway - Construct a trail with a vegetated or earthen surface or a walkway with an artificial surface to facilitate the movement of animals, people, or off-road vehicles.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 20,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Feed and forage balance)",
            "component": "Feed and forage balance",
            "scores": {
              "Crop": 0,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock shelter)",
            "component": "Inadequate livestock shelter",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - dust from unpaved roads",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - windblown dust",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Trail or Walkway - Construct a trail with a vegetated or earthen surface or a walkway with an artificial surface to facilitate the movement of animals, people, or off-road vehicles.",
        "title": "Trail or Walkway - Construct a trail with a vegetated or earthen surface or a walkway with an artificial surface to facilitate the movement of animals, people, or off-road vehicles.",
        "description": "Trail or Walkway - Construct a trail with a vegetated or earthen surface or a walkway with an artificial surface to facilitate the movement of animals, people, or off-road vehicles."
      }
    ]
  },
  "580": {
    "name": "Streambank and Shoreline Protection",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Stream and Shoreline Protection - Install hard structural treatments to stabilize and protect banks of streams,  constructed channels, shorelines of lakes, reservoirs, or estuaries.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Stream and Shoreline Protection - Install hard structural treatments to stabilize and protect banks of streams,  constructed channels, shorelines of lakes, reservoirs, or estuaries.",
        "title": "Stream and Shoreline Protection - Install hard structural treatments to stabilize and protect banks of streams,  constructed channels, shorelines of lakes, reservoirs, or estuaries.",
        "description": "Stream and Shoreline Protection - Install hard structural treatments to stabilize and protect banks of streams,  constructed channels, shorelines of lakes, reservoirs, or estuaries."
      },
      {
        "narrativeCode": "02N",
        "narrative": "Stream and Shoreline Protection - Install nature based treatments to stabilize and protect banks of streams,  constructed channels, shorelines of lakes, reservoirs, or estuaries.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          }
        ],
        "code": "02N",
        "label": "Stream and Shoreline Protection - Install nature based treatments to stabilize and protect banks of streams,  constructed channels, shorelines of lakes, reservoirs, or estuaries.",
        "title": "Stream and Shoreline Protection - Install nature based treatments to stabilize and protect banks of streams,  constructed channels, shorelines of lakes, reservoirs, or estuaries.",
        "description": "Stream and Shoreline Protection - Install nature based treatments to stabilize and protect banks of streams,  constructed channels, shorelines of lakes, reservoirs, or estuaries."
      }
    ]
  },
  "584": {
    "name": "Channel Bed Stabilization",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Stabilization - Use measures to stabilize the bed or bottom of a channel.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 5
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 25
            }
          }
        ],
        "code": "00N",
        "label": "Stabilization - Use measures to stabilize the bed or bottom of a channel.",
        "title": "Stabilization - Use measures to stabilize the bed or bottom of a channel.",
        "description": "Stabilization - Use measures to stabilize the bed or bottom of a channel."
      }
    ]
  },
  "587": {
    "name": "Structure for Water Control",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Water Control - Construct or install a structure in a water management system that conveys water, controls the direction of flow, rate of flow, maintains a desired water surface elevation, or measures water.",
        "concerns": [
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Classic gully erosion)",
            "component": "Classic gully erosion",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from storage and handling of manure, compost, biosolids or non-ag food waste",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 3,
              "Associated Ag Land": 3,
              "Developed Land": 3,
              "Farmstead": 3,
              "Other Rural Land": 3,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 3,
              "Associated Ag Land": 3,
              "Developed Land": 3,
              "Farmstead": 3,
              "Other Rural Land": 3,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          }
        ],
        "code": "00N",
        "label": "Water Control - Construct or install a structure in a water management system that conveys water, controls the direction of flow, rate of flow, maintains a desired water surface elevation, or measures water.",
        "title": "Water Control - Construct or install a structure in a water management system that conveys water, controls the direction of flow, rate of flow, maintains a desired water surface elevation, or measures water.",
        "description": "Water Control - Construct or install a structure in a water management system that conveys water, controls the direction of flow, rate of flow, maintains a desired water surface elevation, or measures water."
      }
    ]
  },
  "595": {
    "name": "Pest Management Conservation System",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Implementation of an IPM SYSTEM to address identified resource concerns.",
        "concerns": [
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Implementation of an IPM SYSTEM to address identified resource concerns.",
        "title": "Implementation of an IPM SYSTEM to address identified resource concerns.",
        "description": "Implementation of an IPM SYSTEM to address identified resource concerns."
      },
      {
        "narrativeCode": "05N",
        "narrative": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential OFFSITE impacts to address identified resource concerns.",
        "concerns": [
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 60,
              "Pasture": 60,
              "Range": 60,
              "Forest": 60,
              "Associated Ag Land": 60,
              "Developed Land": 60,
              "Farmstead": 60,
              "Other Rural Land": 60,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 60,
              "Pasture": 60,
              "Range": 60,
              "Forest": 60,
              "Associated Ag Land": 60,
              "Developed Land": 60,
              "Farmstead": 60,
              "Other Rural Land": 60,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - pesticides VOCs",
            "scores": {
              "Crop": 90,
              "Pasture": 90,
              "Range": 90,
              "Forest": 90,
              "Associated Ag Land": 90,
              "Developed Land": 0,
              "Farmstead": 90,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - pesticide drift",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "05N",
        "label": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential OFFSITE impacts to address identified resource concerns.",
        "title": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential OFFSITE impacts to address identified resource concerns.",
        "description": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential OFFSITE impacts to address identified resource concerns."
      },
      {
        "narrativeCode": "06N",
        "narrative": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential ON-SITE impacts to address identified resource concerns.",
        "concerns": [
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 0,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "06N",
        "label": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential ON-SITE impacts to address identified resource concerns.",
        "title": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential ON-SITE impacts to address identified resource concerns.",
        "description": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential ON-SITE impacts to address identified resource concerns."
      },
      {
        "narrativeCode": "07N",
        "narrative": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential ON-SITE AND OFFSITE impacts to address identified resource concerns.",
        "concerns": [
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Chemical resistance",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 0,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 60,
              "Pasture": 60,
              "Range": 60,
              "Forest": 60,
              "Associated Ag Land": 60,
              "Developed Land": 60,
              "Farmstead": 60,
              "Other Rural Land": 60,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 60,
              "Pasture": 60,
              "Range": 60,
              "Forest": 60,
              "Associated Ag Land": 60,
              "Developed Land": 60,
              "Farmstead": 60,
              "Other Rural Land": 60,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of ozone precursors)",
            "component": "Ozone - pesticides VOCs",
            "scores": {
              "Crop": 90,
              "Pasture": 90,
              "Range": 90,
              "Forest": 90,
              "Associated Ag Land": 90,
              "Developed Land": 0,
              "Farmstead": 90,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - pesticide drift",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          }
        ],
        "code": "07N",
        "label": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential ON-SITE AND OFFSITE impacts to address identified resource concerns.",
        "title": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential ON-SITE AND OFFSITE impacts to address identified resource concerns.",
        "description": "Implementation of an IPM SYSTEM AND MITIGATION of documented potential ON-SITE AND OFFSITE impacts to address identified resource concerns."
      }
    ]
  },
  "601": {
    "name": "Vegetative Barrier",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Seeded or Planted Vegetation - Establish permanent strips of stiff, dense vegetation along the general contour of slopes or across concentrated flow areas to reduce sheet and rill erosion and trap sediment.",
        "concerns": [
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Ephemeral gully erosion)",
            "component": "Ephemeral gully erosion",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of particulate matter (PM) and PM precursors)",
            "component": "PM - pesticide drift",
            "scores": {
              "Crop": 15,
              "Pasture": 0,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 10,
              "Pasture": 0,
              "Range": 0,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 30,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Seeded or Planted Vegetation - Establish permanent strips of stiff, dense vegetation along the general contour of slopes or across concentrated flow areas to reduce sheet and rill erosion and trap sediment.",
        "title": "Seeded or Planted Vegetation - Establish permanent strips of stiff, dense vegetation along the general contour of slopes or across concentrated flow areas to reduce sheet and rill erosion and trap sediment.",
        "description": "Seeded or Planted Vegetation - Establish permanent strips of stiff, dense vegetation along the general contour of slopes or across concentrated flow areas to reduce sheet and rill erosion and trap sediment."
      }
    ]
  },
  "606": {
    "name": "Subsurface Drain",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Subsurface drain - Install a conduit beneath the ground surface to collect and convey excess water to remove or distribute excessive soil water, remove salts and other contaminants from the soil profile, or mitigate degraded plant condition, undesirable plant productivity, and health due to saturated soil, or ponding, and flooding.",
        "concerns": [
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Salt losses to water)",
            "concern": "Water Quality (Salts transported to groundwater)",
            "component": "Salt loss to groundwater",
            "scores": {
              "Crop": 35,
              "Pasture": 35,
              "Range": 0,
              "Forest": 0,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 40,
              "Pasture": 40,
              "Range": 40,
              "Forest": 40,
              "Associated Ag Land": 40,
              "Developed Land": 40,
              "Farmstead": 40,
              "Other Rural Land": 40,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Subsurface drain - Install a conduit beneath the ground surface to collect and convey excess water to remove or distribute excessive soil water, remove salts and other contaminants from the soil profile, or mitigate degraded plant condition, undesirable plant productivity, and health due to saturated soil, or ponding, and flooding.",
        "title": "Subsurface drain - Install a conduit beneath the ground surface to collect and convey excess water to remove or distribute excessive soil water, remove salts and other contaminants from the soil profile, or mitigate degraded plant condition, undesirable plant productivity, and health due to saturated soil, or ponding, and flooding.",
        "description": "Subsurface drain - Install a conduit beneath the ground surface to collect and convey excess water to remove or distribute excessive soil water, remove salts and other contaminants from the soil profile, or mitigate degraded plant condition, undesirable plant productivity, and health due to saturated soil, or ponding, and flooding."
      }
    ]
  },
  "612": {
    "name": "Tree and Shrub Establishment",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Natural Regeneration - Establish, restore or enhance woody plant communities through natural regeneration methods.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 50,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 50,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock shelter)",
            "component": "Inadequate livestock shelter",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 5,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 10,
              "Forest": 30,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 40,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 30,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 0,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Natural Regeneration - Establish, restore or enhance woody plant communities through natural regeneration methods.",
        "title": "Natural Regeneration - Establish, restore or enhance woody plant communities through natural regeneration methods.",
        "description": "Natural Regeneration - Establish, restore or enhance woody plant communities through natural regeneration methods."
      },
      {
        "narrativeCode": "01N",
        "narrative": "Artificial Regeneration - Establish, restore or enhance woody plant communities using hand tools or equipment.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 50,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 0,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Aquatic habitat for fish and other organisms)",
            "component": "Aquatic habitat for fish and other organisms",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 10
            }
          },
          {
            "category": "Soil (Concentrated erosion)",
            "concern": "Soil Erosion (Bank erosion from streams, shorelines or water conveyance channels)",
            "component": "Bank erosion from streams, shorelines or water conveyance channels",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 5,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Drifted snow)",
            "component": "Drifted snow",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 50,
              "Farmstead": 50,
              "Other Rural Land": 50,
              "Water": 0
            }
          },
          {
            "category": "Energy (Inefficient energy use)",
            "concern": "Energy Use (Energy efficiency of equipment and facilities)",
            "component": "Energy efficiency of equipment and facilities",
            "scores": {
              "Crop": 50,
              "Pasture": 50,
              "Range": 50,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 50,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 75,
              "Pasture": 75,
              "Range": 75,
              "Forest": 75,
              "Associated Ag Land": 75,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock shelter)",
            "component": "Inadequate livestock shelter",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 2,
              "Range": 0,
              "Forest": 2,
              "Associated Ag Land": 2,
              "Developed Land": 2,
              "Farmstead": 2,
              "Other Rural Land": 2,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide drift to surface water",
            "scores": {
              "Crop": 30,
              "Pasture": 15,
              "Range": 15,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 5,
              "Pasture": 2,
              "Range": 0,
              "Forest": 2,
              "Associated Ag Land": 2,
              "Developed Land": 2,
              "Farmstead": 2,
              "Other Rural Land": 2,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 5,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 5,
              "Pasture": 10,
              "Range": 10,
              "Forest": 40,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 30,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Ponding and flooding)",
            "component": "Ponding and flooding",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 50,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 0,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 0,
              "Forest": 40,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 0,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Aquatic habitat)",
            "concern": "Aquatic Habitat (Elevated water temperature)",
            "component": "Water temperature effects on aquatic habitat",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 25,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Wind erosion)",
            "component": "Wind erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "01N",
        "label": "Artificial Regeneration - Establish, restore or enhance woody plant communities using hand tools or equipment.",
        "title": "Artificial Regeneration - Establish, restore or enhance woody plant communities using hand tools or equipment.",
        "description": "Artificial Regeneration - Establish, restore or enhance woody plant communities using hand tools or equipment."
      }
    ]
  },
  "634": {
    "name": "Waste Transfer",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Waste Transfer - Install a system using structures, pipes or conduits to convey wastes or waste byproducts from the agricultural production site to storage/treatment or application site.",
        "concerns": [
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen effluent from domestic animal confinement, including milkhouse waste and silage leachate",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from domestic animal confinement, including milkhouse waste and silage leachate",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from storage and handling of manure, compost, biosolids or non-ag food waste",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from storage and handling of manure, compost, biosolids or non-ag food waste",
            "scores": {
              "Crop": 15,
              "Pasture": 15,
              "Range": 15,
              "Forest": 0,
              "Associated Ag Land": 15,
              "Developed Land": 15,
              "Farmstead": 15,
              "Other Rural Land": 15,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Waste Transfer - Install a system using structures, pipes or conduits to convey wastes or waste byproducts from the agricultural production site to storage/treatment or application site.",
        "title": "Waste Transfer - Install a system using structures, pipes or conduits to convey wastes or waste byproducts from the agricultural production site to storage/treatment or application site.",
        "description": "Waste Transfer - Install a system using structures, pipes or conduits to convey wastes or waste byproducts from the agricultural production site to storage/treatment or application site."
      }
    ]
  },
  "642": {
    "name": "Water Well",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Well - Install a water well into an aquifer for water supply.",
        "concerns": [
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 20,
              "Pasture": 20,
              "Range": 20,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Animals (Livestock production limitation)",
            "concern": "Livestock Health (Inadequate livestock water quantity, quality and distribution)",
            "component": "Inadequate livestock water quantity, quality and distribution",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 10,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Inefficient irrigation water use)",
            "component": "Inefficient irrigation water use",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seeps)",
            "component": "Seeps",
            "scores": {
              "Crop": 5,
              "Pasture": 5,
              "Range": 5,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Well - Install a water well into an aquifer for water supply.",
        "title": "Well - Install a water well into an aquifer for water supply.",
        "description": "Well - Install a water well into an aquifer for water supply."
      }
    ]
  },
  "656": {
    "name": "Constructed Wetland",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Constructed Wetland - Install an artificial wetland ecosystem with hydrophytic vegetation for biological treatment of water.",
        "concerns": [
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Concentrated nutrient and pathogen leaching loss from storage and handling of manure, compost, biosolids or non-ag food waste",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Water (Storage and handling of pollutants)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Concentrated nutrient and pathogen surface loss from storage and handling of manure, compost, biosolids or non-ag food waste",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 25,
              "Farmstead": 25,
              "Other Rural Land": 25,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 25,
              "Pasture": 25,
              "Range": 25,
              "Forest": 0,
              "Associated Ag Land": 25,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint nitrogen leaching loss",
            "scores": {
              "Crop": 0,
              "Pasture": 10,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 0,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint nitrogen surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to groundwater)",
            "component": "Nonpoint pesticide leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 10,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field pesticide loss)",
            "concern": "Water Quality (Pesticides transported to surface water)",
            "component": "Nonpoint pesticide surface loss",
            "scores": {
              "Crop": 30,
              "Pasture": 30,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 30,
              "Developed Land": 30,
              "Farmstead": 30,
              "Other Rural Land": 30,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to groundwater)",
            "component": "Nonpoint phosphorus leaching loss",
            "scores": {
              "Crop": 10,
              "Pasture": 10,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 10,
              "Farmstead": 10,
              "Other Rural Land": 10,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Nutrients transported to surface water)",
            "component": "Nonpoint phosphorus surface loss",
            "scores": {
              "Crop": 10,
              "Pasture": 5,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 5,
              "Farmstead": 5,
              "Other Rural Land": 5,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 20,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 20,
              "Farmstead": 20,
              "Other Rural Land": 20,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Constructed Wetland - Install an artificial wetland ecosystem with hydrophytic vegetation for biological treatment of water.",
        "title": "Constructed Wetland - Install an artificial wetland ecosystem with hydrophytic vegetation for biological treatment of water.",
        "description": "Constructed Wetland - Install an artificial wetland ecosystem with hydrophytic vegetation for biological treatment of water."
      }
    ]
  },
  "666": {
    "name": "Forest Stand Improvement",
    "narratives": [
      {
        "narrativeCode": "00N",
        "narrative": "Forest Stand Improvement - Treat species composition, stand structure or density by cutting or killing selected trees or understory vegetation to achieve desired forest conditions or obtain ecosystem services.",
        "concerns": [
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Aggregate instability)",
            "component": "Aggregate instability",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Compaction)",
            "component": "Compaction",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Drought susceptibility",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Air (Air quality emissions)",
            "concern": "Air Quality (Emissions of greenhouse gases - GHGs)",
            "component": "GHGs - carbon stock",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 50,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Groundwater depletion)",
            "component": "Groundwater depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Invasive species",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Naturally available moisture use)",
            "component": "Moisture management",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Organic matter depletion)",
            "component": "Organic matter depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Pest pressure)",
            "concern": "Plant Health (Plant pest pressure)",
            "component": "Plant pest pressure",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant productivity and health)",
            "component": "Plant productivity and health",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 5,
              "Forest": 50,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Degraded plant condition)",
            "concern": "Plant Health (Plant structure and composition)",
            "component": "Plant structure and composition",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 5,
              "Forest": 50,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Weather resilience)",
            "concern": "Water Quantity (Seasonal high water table)",
            "component": "Seasonal high water table",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 5,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Field sediment, nutrient and pathogen loss)",
            "concern": "Water Quality (Sediment transported to surface water)",
            "component": "Sediment from erosion sources",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 10,
              "Associated Ag Land": 10,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Wind and water erosion)",
            "concern": "Soil Erosion (Sheet and rill erosion)",
            "component": "Sheet and rill erosion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Soil (Soil quality limitations)",
            "concern": "Soil Health (Soil organism habitat loss or degradation)",
            "component": "Soil organism habitat loss or degradation",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 20,
              "Associated Ag Land": 20,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Water (Source water depletion)",
            "concern": "Water Quantity (Surface water depletion)",
            "component": "Surface water depletion",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 0,
              "Forest": 15,
              "Associated Ag Land": 15,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Animals (Terrestrial habitat)",
            "concern": "Terrestrial Habitat (Terrestrial habitat for wildlife and invertebrates)",
            "component": "Terrestrial habitat for wildlife and invertebrates",
            "scores": {
              "Crop": 0,
              "Pasture": 0,
              "Range": 30,
              "Forest": 30,
              "Associated Ag Land": 5,
              "Developed Land": 0,
              "Farmstead": 5,
              "Other Rural Land": 0,
              "Water": 0
            }
          },
          {
            "category": "Plants (Fire management)",
            "concern": "Wildfire Hazard (Wildfire hazard from biomass accumulation)",
            "component": "Wildfire hazard from biomass accumulation",
            "scores": {
              "Crop": 0,
              "Pasture": 5,
              "Range": 0,
              "Forest": 50,
              "Associated Ag Land": 0,
              "Developed Land": 0,
              "Farmstead": 0,
              "Other Rural Land": 0,
              "Water": 0
            }
          }
        ],
        "code": "00N",
        "label": "Forest Stand Improvement - Treat species composition, stand structure or density by cutting or killing selected trees or understory vegetation to achieve desired forest conditions or obtain ecosystem services.",
        "title": "Forest Stand Improvement - Treat species composition, stand structure or density by cutting or killing selected trees or understory vegetation to achieve desired forest conditions or obtain ecosystem services.",
        "description": "Forest Stand Improvement - Treat species composition, stand structure or density by cutting or killing selected trees or understory vegetation to achieve desired forest conditions or obtain ecosystem services."
      }
    ]
  }
};
