// data-flowcharts.js — Pure Decision Logic Only (All 11 Practices: 390, 420, 422, 643, 645, 646, 647, 649, 657, 658, 659)
// Metadata, CAPP narratives, and annual payment schedule rates hydrate automatically via app.js from:
//   1. data-practices.js (PRACTICE_CATALOG)
//   2. data-capp.js (CAPP_CATALOG)
//   3. data-payment-schedules.js (PAYMENT_SCHEDULES)

const PRACTICES = {
  "390": {
    code: "390",
    startNode: "gate1",
    nodes: {
      "gate1": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 1: Channel & Streambank Stability",
        text: "Are the stream channel and streambanks stable enough to support herbaceous establishment without severe bank sloughing?",
        options: [
          { label: "No — Unstable Banks / Active Sloughing", next: "stop_banks" },
          { label: "Yes — Banks Stable (or Stabilized)", next: "gate2" }
        ]
      },
      "stop_banks": {
        type: "stop",
        shape: "red-hexagon",
        title: "DO NOT INSTALL 390 ALONE",
        text: "Herbaceous cover alone cannot stabilize actively eroding or vertical banks.",
        action: "Stabilize channel and banks first using Streambank and Shoreline Protection (580) or Grade Stabilization Structure (410) before planning 390."
      },
      "gate2": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 2: Native Seed Bank & Natural Regeneration",
        text: "Does a desirable native seed bank or rootstock already exist on site that will regenerate naturally once disturbance stops?",
        options: [
          { label: "Yes — Adequate Native Seed Bank Exists", next: "stop_regen" },
          { label: "No — Seeding or Planting Required", next: "capp_select" }
        ]
      },
      "stop_regen": {
        type: "stop",
        shape: "red-hexagon",
        title: "SEEDING OR PLANTING NOT REQUIRED (DO NOT USE 390)",
        text: "Seeding or planting is unnecessary when desirable native riparian vegetation will regenerate naturally.",
        action: "Use natural regeneration paired with Access Control (472) or Prescribed Grazing (528)."
      },
      "capp_select": {
        type: "capp",
        shape: "yellow-diamond",
        title: "CAPP Narrative Code",
        text: "Select the applicable CAPP Narrative objective for this site:",
        options: [
          { cappCode: "00N", next: "q_method" },
          { cappCode: "01N", next: "q_method" },
          { cappCode: "02N / 03N", next: "q_method" }
        ]
      },
      "q_method": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Species Mix & Establishment Method",
        text: "Select the site hydrology and species mix needed:",
        options: [
          { label: "Severe hydrology / scour risk requiring live sprigs/plugs + seeding", next: "res_44" },
          { label: "Specialized / high-cost seed mix for specific ecological site", next: "res_41" },
          { label: "Standard native grass & forb mix (Wildlife / Pollinator diversity)", next: "res_40" },
          { label: "Adapted grasses only (Water Quality / Bank stability)", next: "res_39" }
        ]
      },
      "res_39": { type: "result", scenarioId: "390_1" },
      "res_40": { type: "result", scenarioId: "390_2" },
      "res_41": { type: "result", scenarioId: "390_3" },
      "res_44": { type: "result", scenarioId: "390_4" }
    }
  },

  "391": {
    code: "391",
    name: "Riparian Forest Buffer",
    startNode: "g1",
    nodes: {
      g1: { type: "gate", title: "Woody riparian corridor?", text: "Does the site support trees/shrubs rather than herbaceous cover only?", yes: "c1", no: "s_390" },
      s_390: { type: "stop", title: "Route to CPS 390", text: "Herbaceous-only corridors belong under Riparian Herbaceous Cover.", action: "Switch to CPS 390." },
      c1: { type: "capp", title: "FY27 CAPP Narrative", text: "Select standard buffer (00N), CRP-R (00N-CRP-R), or width expansion (03N).", next: "sc1" },
      sc1: {
        type: "scenario_gate",
        title: "Establishment method & browse",
        text: "Match footprint and wildlife browse pressure (ESD-For & ESD-WBio concurrence).",
        options: [
          { label: "<= 1 acre corridor", next: "r1" },
          { label: "Bareroot seedlings (> 1 ac)", next: "r2" },
          { label: "Natural regeneration + fill-in", next: "r3" },
          { label: "Small containers + shelters", next: "r4" },
          { label: "Severe beaver/elk/moose browse (per stem)", next: "r5" }
        ]
      },
      r1: { type: "result", scenarioId: "391_1" },
      r2: { type: "result", scenarioId: "391_2" },
      r3: { type: "result", scenarioId: "391_3" },
      r4: { type: "result", scenarioId: "391_4" },
      r5: { type: "result", scenarioId: "391_5" }
    }
  },
  "395": {
    code: "395",
    name: "Stream Habitat Improvement",
    startNode: "g1",
    nodes: {
      g1: { type: "gate", title: "Isolating intact native habitat (SVAP > 5)?", text: "Yes routes to a fish barrier; No requires degraded habitat (SVAP < 5).", yes: "r6", no: "c1" },
      c1: { type: "capp", title: "FY27 CAPP Narrative", text: "Select 00N or 01N for instream/riparian habitat restoration.", next: "sc1" },
      sc1: {
        type: "scenario_gate",
        title: "Instream treatment",
        text: "Do not duplicate standalone 390/391 acres under scenario 1.",
        options: [
          { label: "Forested riparian zone", next: "r1" },
          { label: "Low-complexity instream structure", next: "r2" },
          { label: "Complex rock & wood structure", next: "r3" },
          { label: "Backwater refuge", next: "r4" },
          { label: "Discrete structure <= 80 tons", next: "r5" }
        ]
      },
      r1: { type: "result", scenarioId: "395_1" },
      r2: { type: "result", scenarioId: "395_2" },
      r3: { type: "result", scenarioId: "395_3" },
      r4: { type: "result", scenarioId: "395_4" },
      r5: { type: "result", scenarioId: "395_5" },
      r6: { type: "result", scenarioId: "395_6" }
    }
  },
  "396": {
    code: "396",
    name: "Aquatic Organism Passage",
    startNode: "g1",
    nodes: {
      g1: { type: "gate", title: "Fixing an AOP barrier?", text: "If livestock/equipment access drives the job without an AOP barrier, use 578.", yes: "c1", no: "s_578" },
      s_578: { type: "stop", title: "Route to CPS 578", text: "Access-driven crossings belong under Stream Crossing.", action: "Switch to CPS 578." },
      c1: { type: "capp", title: "FY27 CAPP Narrative", text: "Confirm 00N with ESD-AqEco & CED-HE concurrence.", next: "sc1" },
      sc1: {
        type: "scenario_gate",
        title: "Passage intervention",
        text: "Select barrier removal, crossing, fishway, or diversion screen.",
        options: [
          { label: "Remove concrete dam", next: "r1" },
          { label: "Remove earthen dam", next: "r2" },
          { label: "Remove weir / non-dam barrier", next: "r3" },
          { label: "Bridge", next: "r4" },
          { label: "Low-water crossing", next: "r5" },
          { label: "Bottomless arch (galvanized steel)", next: "r6" },
          { label: "Bottomless arch (aluminum, corrosive)", next: "r7" },
          { label: "Concrete box culvert", next: "r8" },
          { label: "Corrugated metal pipe (DIF)", next: "r9" },
          { label: "Nature-like fishway", next: "r10" },
          { label: "Concrete fish ladder", next: "r11" },
          { label: "Paddlewheel fish screen (small diversion)", next: "r12" },
          { label: "Rotating drum screen (large diversion)", next: "r13" }
        ]
      },
      r1: { type: "result", scenarioId: "396_1" },
      r2: { type: "result", scenarioId: "396_2" },
      r3: { type: "result", scenarioId: "396_3" },
      r4: { type: "result", scenarioId: "396_4" },
      r5: { type: "result", scenarioId: "396_5" },
      r6: { type: "result", scenarioId: "396_6" },
      r7: { type: "result", scenarioId: "396_7" },
      r8: { type: "result", scenarioId: "396_8" },
      r9: { type: "result", scenarioId: "396_9" },
      r10: { type: "result", scenarioId: "396_10" },
      r11: { type: "result", scenarioId: "396_11" },
      r12: { type: "result", scenarioId: "396_12" },
      r13: { type: "result", scenarioId: "396_13" }
    }
  },
  "397": {
    code: "397",
    name: "Aquaculture Pond",
    startNode: "g1",
    nodes: {
      g1: { type: "gate", title: "New earthen aquaculture pond?", text: "Non-aquaculture -> 378; tanks/raceways -> 398; existing pond -> 399.", yes: "c1", no: "s_alt" },
      s_alt: { type: "stop", title: "Route to 378, 398, or 399", text: "Match structure type and production purpose.", action: "Use 378, 398, or 399." },
      c1: { type: "capp", title: "FY27 CAPP Narrative", text: "Select 00N (CED-CCE & ESD-AqEco concurrence).", next: "r1" },
      r1: { type: "result", scenarioId: "397_1" }
    }
  },
  "398": {
    code: "398",
    name: "Fish Raceway or Tank",
    startNode: "g1",
    nodes: {
      g1: { type: "gate", title: "Intensive raceway or tank system?", text: "Earthen production ponds belong under CPS 397.", yes: "c1", no: "s_397" },
      s_397: { type: "stop", title: "Route to CPS 397", text: "Use Aquaculture Pond for earthen ponds.", action: "Switch to CPS 397." },
      c1: { type: "capp", title: "FY27 CAPP Narrative", text: "Select 00N (ESD-AqEco & CED-DE concurrence).", next: "r1" },
      r1: { type: "result", scenarioId: "398_1" }
    }
  },
  "399": {
    code: "399",
    name: "Fishpond Management",
    startNode: "g1",
    nodes: {
      g1: { type: "gate", title: "Managing an existing pond?", text: "New construction belongs under 397 (aquaculture) or 378 (general).", yes: "c1", no: "s_new" },
      s_new: { type: "stop", title: "Route to 397 or 378", text: "CPS 399 applies only to existing ponds.", action: "Switch to 397 or 378." },
      c1: { type: "capp", title: "FY27 CAPP Narrative", text: "Select 00N.", next: "sc1" },
      sc1: {
        type: "scenario_gate",
        title: "Primary limiting factor",
        text: "Match DO/stratification, depth, or cover/spawning deficit.",
        options: [
          { label: "Low DO / stratification", next: "r1" },
          { label: "Shallow / uniform depth", next: "r2" },
          { label: "Missing cover / spawning substrate", next: "r3" }
        ]
      },
      r1: { type: "result", scenarioId: "399_1" },
      r2: { type: "result", scenarioId: "399_2" },
      r3: { type: "result", scenarioId: "399_3" }
    }
  },
  "400": {
    code: "400",
    name: "Bivalve Aquaculture Gear and Biofouling Control",
    startNode: "c1",
    nodes: {
      c1: { type: "capp", title: "FY27 CAPP Narrative", text: "Select 00N; disable in inland state profiles via rates-config.js.", next: "sc1" },
      sc1: {
        type: "scenario_gate",
        title: "Culture method",
        text: "Labor-only first-year monitoring; clean fouled gear onshore.",
        options: [
          { label: "Epifaunal gear (per unit)", next: "r1" },
          { label: "Infaunal seeded beds (per acre)", next: "r2" }
        ]
      },
      r1: { type: "result", scenarioId: "400_1" },
      r2: { type: "result", scenarioId: "400_2" }
    }
  },
  
  "420": {
    code: "420",
    startNode: "gate1",
    nodes: {
      "gate1": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 1: Vegetative Management Only?",
        text: "Can habitat targets (WHEG >= 0.50) be achieved using vegetative management alone without planting?",
        options: [
          { label: "Yes — Existing Native Cover Can Be Managed", next: "stop_mgmt" },
          { label: "No — New Planting / Interplanting Required", next: "gate2" }
        ]
      },
      "stop_mgmt": {
        type: "stop",
        shape: "red-hexagon",
        title: "DO NOT USE CODE 420",
        text: "Planting is unnecessary when existing native vegetation can meet habitat goals through management.",
        action: "Use management practices instead: Prescribed Burning (338), Prescribed Grazing (528), Forest Stand Improvement (666), Brush/Weed Management (314/315), or Early Successional Habitat Development-Management (647)."
      },
      "gate2": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 2: Scope Exclusion Check",
        text: "Is the primary objective tree/shrub establishment for timber or woody fiber, forage production, or critical area erosion control?",
        options: [
          { label: "Yes — Primary Goal Is Timber/Woody Fiber, Forage, or Erosion Control", next: "stop_scope" },
          { label: "No — Primary Goal Is Wildlife / Pollinator Habitat", next: "capp_select" }
        ]
      },
      "stop_scope": {
        type: "stop",
        shape: "red-hexagon",
        title: "OUT OF SCOPE FOR CODE 420",
        text: "Code 420 applies only where wildlife/invertebrate habitat is the primary objective.",
        action: "Use Tree and Shrub Establishment (612), Pasture and Hay Planting (512), Range Planting (550), or Critical Area Planting (342)."
      },
      "capp_select": {
        type: "capp",
        shape: "yellow-diamond",
        title: "CAPP Narrative Code",
        text: "Select the applicable CAPP Narrative objective:",
        options: [
          { cappCode: "00N", next: "q_scale_00n" },
          { cappCode: "01N", next: "q_scale_01n" }
        ]
      },
      "q_scale_00n": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Planting Scale & Material Type",
        text: "Select the treatment area size and planting material:",
        options: [
          { label: "Small Area (<= 0.25 ac / 10,890 sq ft) — Potted Plants / Seedlings / Shrubs", next: "res_192" },
          { label: "Small Area (<= 0.25 ac / 10,890 sq ft) — Herbaceous Plugs", next: "res_303" },
          { label: "Small Acreage (< 5 ac) — Combined Seeding + Supplemental Plugs/Shrubs", next: "res_272" },
          { label: "Field Scale (Typ. 5 ac) — Broadcast or Drill Seeding", next: "q_landuse" }
        ]
      },
      "q_scale_01n": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Interplanting Scale & Land Use",
        text: "Select the interplanting method and site land use:",
        options: [
          { label: "Spot Treatment & Hand Planting (~225 sq ft) — Potted Plants/Shrubs", next: "res_257" },
          { label: "Acreage-Scale Interplanting on Active Cropland (Foregone Income)", next: "q_crop_div" }
        ]
      },
      "q_landuse": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Land Use & Foregone Income Eligibility",
        text: "Is the field-scale seeding occurring on active cropland eligible for foregone income, or fallow/non-cropland?",
        options: [
          { label: "Active Cropland (With Foregone Income)", next: "q_crop_div" },
          { label: "Fallow or Non-Cropland (No Foregone Income)", next: "q_noncrop_div" }
        ]
      },
      "q_crop_div": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Cropland Species Diversity Tier",
        text: "Select the seed mix diversity level:",
        options: [
          { label: "Low Species Diversity", next: "res_302" },
          { label: "High Species Diversity", next: "res_271" },
          { label: "Specialized Habitat Requirements", next: "res_193" }
        ]
      },
      "q_noncrop_div": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Non-Cropland Species Diversity Tier",
        text: "Select the seed mix diversity level:",
        options: [
          { label: "Low Species Diversity", next: "res_301" },
          { label: "High Species Diversity", next: "res_299" },
          { label: "Specialized Habitat Requirements", next: "res_300" }
        ]
      },
      "res_192": { type: "result", scenarioId: "420_1" },
      "res_257": { type: "result", scenarioId: "420_2" },
      "res_303": { type: "result", scenarioId: "420_3" },
      "res_272": { type: "result", scenarioId: "420_4" },
      "res_302": { type: "result", scenarioId: "420_5" },
      "res_271": { type: "result", scenarioId: "420_6" },
      "res_193": { type: "result", scenarioId: "420_7" },
      "res_301": { type: "result", scenarioId: "420_8" },
      "res_299": { type: "result", scenarioId: "420_9" },
      "res_300": { type: "result", scenarioId: "420_10" }
    }
  },

  "422": {
    code: "422",
    startNode: "gate1",
    nodes: {
      "gate1": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 1: Primary Purpose Check",
        text: "Is the primary purpose erosion control, nutrient trapping, or snow trapping?",
        options: [
          { label: "Yes — Primary Purpose Is Erosion, Nutrient, or Snow Trapping", next: "stop_purpose" },
          { label: "No — Primary Purpose Is Wildlife, IPM, or Air Quality/Visual Screen", next: "gate2" }
        ]
      },
      "stop_purpose": {
        type: "stop",
        shape: "red-hexagon",
        title: "DO NOT USE CODE 422",
        text: "Code 422 is not intended for erosion control, nutrient filtration, or snow management.",
        action: "Use Windbreak/Shelterbelt Establishment (380), Riparian Forest Buffer (391), Filter Strip (393), Vegetative Barrier (601), Cross Wind Trap Strips (589C), or Alley Cropping (311)."
      },
      "gate2": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 2: Grassland Fragmentation Check",
        text: "Is the site located within an open grassland supporting area-sensitive grassland nesting birds?",
options: [
{ label: "Yes — Open Grassland with Area-Sensitive Birds", next: "stop_grassland" },
{ label: "No — Suitable Landscape Context for Linear Cover", next: "capp_select" }
]
},
"stop_grassland": {
type: "stop",
shape: "red-hexagon",
title: "AVOID HEDGEROW PLANTING (DO NOT USE 422)",
text: "Linear woody cover fragments open grassland and increases nest predation and cowbird parasitism.",
action: "Use Wildlife Habitat Planting (420) or Early Successional Habitat Development-Management (647) instead."
},
"capp_select": {
type: "capp",
shape: "yellow-diamond",
title: "CAPP Narrative & Hedgerow Type",
text: "Select the hedgerow configuration and primary objective:",
options: [
{ cappCode: "00N", next: "q_terrain" },
{ cappCode: "01N", next: "res_32" },
{ cappCode: "02N", next: "q_screen" }
]
},
"q_terrain": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Site Terrain & Planting Method",
text: "Select site access and planting labor requirements:",
options: [
{ label: "Rugged / difficult-to-access terrain requiring hand planting", next: "res_30" },
{ label: "Flat, accessible terrain suitable for machine planting", next: "res_31" }
]
},
"q_screen": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Screening / Air Quality Application Type",
text: "Select the target screening application:",
options: [
{ label: "Poultry house exhaust fans (odor & particulate matter mitigation)", next: "res_29" },
{ label: "Field visual, noise, dust, or pesticide drift screen (50-65% density)", next: "stop_screen_guidance" }
]
},
"res_30": { type: "result", scenarioId: "422_2" },
"res_31": { type: "result", scenarioId: "422_3" },
"res_32": { type: "result", scenarioId: "422_4" },
"res_29": { type: "result", scenarioId: "422_1" },
"stop_screen_guidance": {
type: "stop",
shape: "red-hexagon",
title: "DESIGN GUIDANCE ONLY (NO SEPARATE PAYMENT SCENARIO)",
text: "Field visual, noise, dust, and pesticide drift screens (50-65% porosity) do not have a standalone payment scenario in the current schedule.",
action: "Select chemical-tolerant species and exclude pollinator-attractive plants if intercepting toxic pesticide drift. Use Scenario 30 or 31 only if meeting full woody wildlife hedgerow criteria."
}
}
},

"578": {
    code: "578",
    name: "Stream Crossing",
    startNode: "g1",
    nodes: {
      g1: { type: "gate", title: "Livestock/equipment access (not an AOP fix)?", text: "If fixing an aquatic-organism barrier drives the project, use CPS 396.", yes: "c1", no: "s_396" },
      s_396: { type: "stop", title: "Route to CPS 396", text: "AOP-driven crossings belong under Aquatic Organism Passage.", action: "Switch to CPS 396." },
      c1: { type: "capp", title: "FY27 CAPP Narrative", text: "Select 00N, 01N, or 02N (CED-HE & ESD-AqEco concurrence).", next: "sc1" },
      sc1: {
        type: "scenario_gate",
        title: "Crossing type",
        text: "Pair with 382/472/614 to prevent channel loafing.",
        options: [
          { label: "Hard armored low-water ford", next: "r1" },
          { label: "Block / geocell / paver ford", next: "r2" },
          { label: "Access culvert (DIF)", next: "r3" },
          { label: "Access bridge", next: "r4" }
        ]
      },
      r1: { type: "result", scenarioId: "578_1" },
      r2: { type: "result", scenarioId: "578_2" },
      r3: { type: "result", scenarioId: "578_3" },
      r4: { type: "result", scenarioId: "578_4" }
    }
  },
  "614": {
    code: "614",
    name: "Watering Facility",
    startNode: "c1",
    nodes: {
      c1: { type: "capp", title: "FY27 CAPP Narrative", text: "Select 00N (CED-AE & ESD-WBio concurrence); prefer off-stream over ramps.", next: "sc1" },
      sc1: {
        type: "scenario_gate",
        title: "Facility type",
        text: "Include 649 wildlife escape ramps on troughs/tanks.",
        options: [
          { label: "Portable tank", next: "r1" },
          { label: "Tire trough", next: "r4" },
          { label: "Permanent trough <= 750 gal (base + impl.)", next: "r7" },
          { label: "Permanent trough > 750 gal (base + impl.)", next: "r11" },
          { label: "Frost-free tank", next: "r9" },
          { label: "Insulated tank with cover", next: "r10" },
          { label: "Backup storage tank (base + impl.)", next: "r5" },
          { label: "Water ramp, rock on geotextile", next: "r2" },
          { label: "Water ramp, rock in geocell", next: "r3" }
          ]
          },
          r1: { type: "result", scenarioId: "614_1" },
          r2: { type: "result", scenarioId: "614_2" },
          r3: { type: "result", scenarioId: "614_3" },
          r4: { type: "result", scenarioId: "614_4" },
          r5: { type: "result", scenarioId: "614_5" },
          r7: { type: "result", scenarioId: "614_7" },
          r9: { type: "result", scenarioId: "614_9" },
          r10: { type: "result", scenarioId: "614_10" },
          r11: { type: "result", scenarioId: "614_11" }
          }
          },
"643": {
code: "643",
startNode: "gate1",
nodes: {
"gate1": {
type: "gate",
shape: "black-diamond",
title: "Pre-Condition 1: Historical Site Verification",
text: "Did the site historically support a rare or declining natural community (verified by ecological site description, soils, or historical records)?",
options: [
{ label: "No — Site Did Not Historically Support This Community", next: "stop_history" },
{ label: "Yes — Verified Historical Rare/Declining Community", next: "gate2" }
]
},
"stop_history": {
type: "stop",
shape: "red-hexagon",
title: "DO NOT USE CODE 643",
text: "Code 643 requires restoring a rare or declining natural community that historically occupied the site.",
action: "Use Wetland Restoration (657), Wildlife Habitat Management (645), Range Planting (550), or Tree and Shrub Establishment (612)."
},
"gate2": {
type: "gate",
shape: "black-diamond",
title: "Pre-Condition 2: Annual Management Sufficiency",
text: "Can target plant and animal community conditions be met solely through annual management actions without physical or hydrologic restoration?",
options: [
{ label: "Yes — Annual Management Alone Meets Targets", next: "stop_annual" },
{ label: "No — Physical or Hydrologic Restoration Needed", next: "capp_select" }
]
},
"stop_annual": {
type: "stop",
shape: "red-hexagon",
title: "DO NOT USE CODE 643",
text: "Code 643 is ineligible where annual management alone achieves the target community.",
action: "Use Prescribed Burning (338), Prescribed Grazing (528), Forest Stand Improvement (666), or Pest Management Conservation System (595) / Herbaceous Weed Treatment (315)."
},
"capp_select": {
type: "capp",
shape: "yellow-diamond",
title: "CAPP Narrative Code",
text: "Select the applicable CAPP Narrative category:",
options: [
{ cappCode: "00N", next: "q_micro" },
{ cappCode: "01N", next: "q_stream" },
{ cappCode: "02N", next: "q_oyster" }
]
},
"q_micro": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Micro-Topography Depth & Equipment",
text: "Select the excavation depth and equipment required:",
options: [
{ label: "Shallow Micro-Topographic Features (2-6 in.) — Normal Farming Equipment", next: "res_5" },
{ label: "Deep Micro-Topographic Features (6-12 in.) — Heavy Equipment", next: "res_6" }
]
},
"q_stream": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Low-Tech Stream Structure Type",
text: "Select the low-tech process-based restoration structure type:",
options: [
{ label: "Woody Structures — Beaver Dam Analogues (BDAs) or Post-Assisted Log Structures (PALS)", next: "res_221" },
{ label: "Rock Structures — Zuni Bowls, One-Rock Dams, or Rock Rundowns", next: "res_226" }
]
},
"q_oyster": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Oyster Reef Implementation Method / Phase",
text: "Select the oyster reef restoration or monitoring method:",
options: [
{ label: "Bulk / Acreage Reef Construction (Bagged Dredging, Barge Crane, or New Site Shell)", next: "q_oyster_bulk" },
{ label: "Tote-Based Reef Restoration (Spat on Shell Only or Shell Only)", next: "q_oyster_tote" },
{ label: "Oyster Bar Construction (Base & Implementation) or Annual Monitoring (Yrs 1-3)", next: "q_oyster_bar" }
]
},
"q_oyster_bulk": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Bulk Oyster Reef Method",
text: "Select the bulk installation scenario:",
options: [
{ label: "Bagged Dredging, Spat on Shell", next: "res_247" },
{ label: "Barge Crane", next: "res_289" },
{ label: "Restoration, Planted Shells on New Site", next: "res_352" }
]
},
"q_oyster_tote": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Tote-Based Oyster Reef Method",
text: "Select the tote-based scenario:",
options: [
{ label: "Restoration, Spat on Shell Only", next: "res_310" },
{ label: "Restoration, Communities with Shell Only", next: "res_331" }
]
},
"q_oyster_bar": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Oyster Bar or Monitoring Scenario",
text: "Select the oyster bar or monitoring phase:",
options: [
{ label: "Oyster Bar, Spat on Cultch (Base + Implementation)", next: "res_436_457" },
{ label: "Oyster Bar, No Spat on Cultch (Base + Implementation)", next: "res_478_499" },
{ label: "Oyster Reef Monitoring (Years 1-3)", next: "res_373_415" }
]
},
"res_5": { type: "result", scenarioId: "643_1" },
"res_6": { type: "result", scenarioId: "643_2" },
"res_221": { type: "result", scenarioId: "643_3" },
"res_226": { type: "result", scenarioId: "643_4" },
"res_247": { type: "result", scenarioId: "643_5" },
"res_289": { type: "result", scenarioId: "643_6" },
"res_352": { type: "result", scenarioId: "643_7" },
"res_310": { type: "result", scenarioId: "643_8" },
"res_331": { type: "result", scenarioId: "643_9" },
"res_436_457": { type: "result", scenarioId: "643_10" },
"res_478_499": { type: "result", scenarioId: "643_11" },
"res_373_415": { type: "result", scenarioId: "643_12" }
}
},
  "645": {
    code: "645",
    startNode: "gate1",
    nodes: {
      "gate1": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 1: More Specific NRCS Practice Check",
        text: "Does a MORE SPECIFIC NRCS practice standard exist for the primary action needed on this site?",
        options: [
          { label: "Yes — A Specific Standard Covers the Primary Action", next: "stop_specific" },
          { label: "No — Action Fits Code 645 Management Criteria", next: "capp_select" }
        ]
      },
      "stop_specific": {
        type: "stop",
        shape: "red-hexagon",
        title: "DO NOT USE CODE 645",
        text: "Code 645 cannot substitute for a more specific NRCS conservation practice standard.",
        action: "Use the specific standard instead: Wildlife Habitat Planting (420), Early Successional Habitat Development-Management (647), Wetland Wildlife Habitat Management (644), Riparian Herbaceous Cover (390), Structures for Wildlife (649), Prescribed Burning (338), or Prescribed Grazing (528)."
      },
      "capp_select": {
        type: "capp",
        shape: "yellow-diamond",
        title: "CAPP Narrative Code",
        text: "Select the applicable CAPP Narrative level:",
        options: [
          { cappCode: "00N", next: "q_action" },
          { cappCode: "01N", next: "q_action" }
        ]
      },
      "q_action": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Target Habitat Management Action",
        text: "Select the primary wildlife habitat management action:",
        options: [
          { label: "Plant annual seasonal food or cover", next: "q_annual_land" },
          { label: "Set back woody succession / increase structural diversity", next: "q_disturb" },
          { label: "Delayed harvest to protect nesting wildlife (Silage-Corn Rotation)", next: "res_628" },
          { label: "Wildlife movement passage or carnivore deterrent fencing", next: "q_fence" }
        ]
      },
      "q_annual_land": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Land Use & Cropping Season Impact",
        text: "Select the land use and foregone income status:",
        options: [
          { label: "Non-Cropland (Mowing, disking, fertilizer & annual seed)", next: "res_327" },
          { label: "Cropland — With Foregone Income (Replaces cash crop)", next: "res_392" },
          { label: "Cropland — Without Foregone Income (Outside cash-crop season)", next: "res_393" }
        ]
      },
      "q_disturb": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Disturbance Method & Bare Ground Need",
        text: "Select the mechanical vegetation management method:",
        options: [
          { label: "Mowing (Set back woody growth & increase height diversity)", next: "res_586" },
          { label: "Disking (Create bare ground & early successional brood habitat)", next: "res_607" }
        ]
      },
      "q_fence": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Fence Passage or Carnivore Deterrence Method",
        text: "Select the fence management or deterrent scenario:",
        options: [
          { label: "Adjustable-Wire / Lay-Down Fence & Gates (Wildlife passage)", next: "res_397" },
          { label: "Turbo Fladry Carnivore Deterrent Fence — Year One (Install & takedown)", next: "res_398" },
          { label: "Turbo Fladry Carnivore Deterrent Fence — Years Two Through Five", next: "res_399" }
        ]
      },
      "res_327": { type: "result", scenarioId: "645_1" },
      "res_392": { type: "result", scenarioId: "645_2" },
      "res_393": { type: "result", scenarioId: "645_3" },
      "res_586": { type: "result", scenarioId: "645_4" },
      "res_607": { type: "result", scenarioId: "645_5" },
      "res_628": { type: "result", scenarioId: "645_6" },
      "res_397": { type: "result", scenarioId: "645_7" },
      "res_398": { type: "result", scenarioId: "645_8" },
      "res_399": { type: "result", scenarioId: "645_9" }
    }
  },

  "646": {
    code: "646",
    startNode: "gate1",
    nodes: {
      "gate1": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 1: Water Control Infrastructure Check",
        text: "Is the necessary water control infrastructure (dikes, water control structures, or pumps) already in place or planned via separate practices?",
        options: [
          { label: "No — Infrastructure Not in Place or Planned", next: "stop_infra" },
          { label: "Yes — Infrastructure Present or Planned", next: "gate2" }
        ]
      },
      "stop_infra": {
        type: "stop",
        shape: "red-hexagon",
        title: "INFRASTRUCTURE REQUIRED FIRST (DO NOT USE 646 ALONE)",
        text: "Code 646 covers seasonal water manipulation and requires functional water-control infrastructure.",
        action: "Plan and install Dike and Levee (356), Structure for Water Control (587), or Pumping Plant (533) first."
      },
      "gate2": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 2: Scope Exclusion Check",
        text: "Is the primary purpose permanent wetland restoration, livestock watering, or agricultural wastewater management?",
        options: [
          { label: "Yes — Permanent Restoration, Livestock Water, or Wastewater", next: "stop_scope" },
          { label: "No — Seasonal Wildlife / Fish Shallow-Water Habitat", next: "q_taxa" }
        ]
      },
      "stop_scope": {
        type: "stop",
        shape: "red-hexagon",
        title: "OUT OF SCOPE FOR CODE 646",
        text: "Code 646 applies only to seasonal water management for wildlife or fish habitat.",
        action: "Use Wetland Restoration (657), Wetland Creation (658), Watering Facility (614), or Pond (378)."
      },
      "q_taxa": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Primary Target Taxa & Flow Requirement",
        text: "Select the target species group and water flow pattern:",
        options: [
          { label: "Cropland (e.g., Rice) for Fish — Continual Pumped Flow + Fish Passage", next: "res_7" },
          { label: "Wildlife / Waterfowl / Shorebirds / Amphibians — Managed Seasonal Water Levels (Flooding & Drawdown)", next: "q_delivery" }
        ]
      },
      "q_delivery": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Water Delivery Method",
        text: "How is seasonal water supplied to the impoundment?",
        options: [
          { label: "Capture / Divert Water (Gravity / runoff — no mechanical pumping)", next: "q_cap_labor" },
          { label: "Pump Water Onsite (Mechanical pumping required)", next: "q_pump_labor" }
        ]
      },
      "q_cap_labor": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Site Management & Labor Intensity (Capture Water)",
        text: "Select the expected monitoring and beaver/structure maintenance intensity:",
        options: [
          { label: "High Labor — Active beaver activity or inefficient control structures", next: "res_3" },
          { label: "Low Labor — Reliable gravity capture with minimal maintenance", next: "res_4" }
        ]
      },
      "q_pump_labor": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Site Management & Labor Intensity (Pump Water)",
        text: "Select the expected pumping, monitoring, and beaver/structure maintenance intensity:",
        options: [
          { label: "High Labor — Active beaver activity or complex control adjustments", next: "res_5" },
          { label: "Low Labor — Standard pumping with low structure maintenance", next: "res_6" }
        ]
      },
      "res_3": { type: "result", scenarioId: "646_1" },
      "res_4": { type: "result", scenarioId: "646_2" },
      "res_5": { type: "result", scenarioId: "646_3" },
      "res_6": { type: "result", scenarioId: "646_4" },
      "res_7": { type: "result", scenarioId: "646_5" }
    }
  },

  "647": {
    code: "647",
    startNode: "gate1",
    nodes: {
      "gate1": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 1: Native Seed Bank / Rootstock Check",
        text: "Is the desirable native seed bank or rootstock depleted such that supplemental seeding is required?",
        options: [
          { label: "Yes — Native Seed Bank Depleted (Supplemental Seeding Required)", next: "stop_seed" },
          { label: "No — Native Seed Bank / Rootstock Will Regenerate", next: "gate2" }
        ]
      },
      "stop_seed": {
        type: "stop",
        shape: "red-hexagon",
        title: "SUPPLEMENTAL SEEDING REQUIRED FIRST (DO NOT USE 647 ALONE)",
        text: "Code 647 relies on natural regeneration from existing seed banks or rootstock.",
        action: "Establish native cover first using Wildlife Habitat Planting (420), Conservation Cover (327), or Range Planting (550)."
      },
      "gate2": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 2: Scope Exclusion Check",
        text: "Is the primary objective timber or wood fiber production, or noxious/invasive weed eradication alone?",
        options: [
          { label: "Yes — Primary Goal Is Timber/Wood Fiber Production or Weed Eradication Alone", next: "stop_scope" },
          { label: "No — Primary Goal Is Early Successional Wildlife Habitat", next: "q_cover" }
        ]
      },
      "stop_scope": {
        type: "stop",
        shape: "red-hexagon",
        title: "OUT OF SCOPE FOR CODE 647",
        text: "Code 647 applies only where creating or maintaining early successional wildlife habitat is the primary purpose.",
action: "Use Forest Stand Improvement (666), Brush Management (314), or Herbaceous Weed Treatment (315)."
},
"q_cover": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Existing Vegetative Cover & Landscape Setting",
text: "Select the existing vegetation structure and site condition:",
options: [
{ label: "1. Open Herbaceous / Pasture / Field Edge / Pivot Corner", next: "q_herb_goal" },
{ label: "2. Abrupt Forest-to-Field Transition ('Hard Edge')", next: "res_49" },
{ label: "3. Overgrown / Closed-Canopy Scrub-Shrub Stand", next: "res_70" },
{ label: "4. Closed-Canopy or Degraded Forest Stand (Creating Opening)", next: "q_forest_method" }
]
},
"q_herb_goal": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Primary Disturbance Goal (Open Herbaceous)",
text: "Select the vegetation disturbance method needed:",
options: [
{ label: "Mowing — Increase height diversity & set back woody encroachment", next: "res_1" },
{ label: "Disking — Expose bare ground for annual forbs & brood habitat", next: "res_2" }
]
},
"q_forest_method": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Tree Removal Method (Closed-Canopy Forest Opening)",
text: "Select the equipment and treatment method:",
options: [
{ label: "Hand Tools — Chainsaws & herbicide stump treatment", next: "res_91" },
{ label: "Machinery — Heavy equipment (e.g., dozer / feller-buncher)", next: "res_112" }
]
},
"res_1": { type: "result", scenarioId: "647_1" },
"res_2": { type: "result", scenarioId: "647_2" },
"res_49": { type: "result", scenarioId: "647_3" },
"res_70": { type: "result", scenarioId: "647_4" },
"res_91": { type: "result", scenarioId: "647_5" },
"res_112": { type: "result", scenarioId: "647_6" }
}
},
"649": {
code: "649",
startNode: "gate1",
nodes: {
"gate1": {
type: "gate",
shape: "black-diamond",
title: "Pre-Condition 1: Primary Structural Purpose Check",
text: "Is the structure needed primarily for livestock containment, human access, or gully/erosion control rather than wildlife habitat?",
options: [
{ label: "Yes — Livestock Containment, Human Access, or Erosion Control", next: "stop_scope" },
{ label: "No — Structure Replaces Missing Natural Wildlife Habitat Feature", next: "q_cat" }
]
},
"stop_scope": {
type: "stop",
shape: "red-hexagon",
title: "OUT OF SCOPE FOR CODE 649",
text: "Code 649 applies only to structures installed or retrofitted specifically for wildlife habitat or passage.",
action: "Use Fence (382), Trails and Walkways (575), or Grade Stabilization Structure (410)."
},
"q_cat": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Wildlife Structure Category",
text: "Select the type of wildlife structure needed:",
options: [
{ label: "1. Nesting, Perching & Roosting Structures (Boxes, Poles, Platforms, Snags)", next: "q_nest" },
{ label: "2. Cover, Loafing, Basking & Hibernacula Structures (Brush Piles, Logs, Fish/Basking)", next: "q_cover" },
{ label: "3. Fence Retrofits, Markers & Wildlife Passage / Escape", next: "q_passage" },
{ label: "4. Carnivore Deterrence (12-Foot Electric Mat)", next: "res_76" }
]
},
"q_nest": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Nesting, Perching & Roosting Structure Type",
text: "Select the specific nesting or perching structure:",
options: [
{ label: "Small Nesting Box — Without Pole (Tree/building mounted)", next: "res_79" },
{ label: "Small Nesting Box — With Wood Pole (No predator deterrent)", next: "res_2" },
{ label: "Large Nesting Box — Tree/building mounted (Waterfowl, bats, barn owls)", next: "res_55" },
{ label: "Nesting Box / Raptor Perch w/ Steel Pole + Predator Deterrent OR Underground Burrow", next: "res_4" },
{ label: "Artificial Raptor Perch or Platform (Pole-mounted)", next: "res_56" },
{ label: "Tree Structure for Raptors or Owls (Crown cut & reshaped)", next: "res_63" },
{ label: "Snag Creation and Single Hinge Cut", next: "res_62" }
]
},
"q_cover": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Cover, Basking & Hibernacula Structure Type",
text: "Select the specific ground or aquatic cover structure:",
options: [
{ label: "Brush Pile and Hinge Cut — Small (10x20 ft; 2-3 trees < 12 in. dia.)", next: "res_7" },
{ label: "Brush Pile and Hinge Cut — Large (30x50 ft; 5-10 trees >= 12 in. dia.)", next: "res_77" },
{ label: "Downed Habitat Log (Large woody material for basking/shelter)", next: "res_57" },
{ label: "Hibernacula or Rock Structure (Excavated or above-ground)", next: "res_61" },
{ label: "Floating Basking Structure (Deepwater reptile/waterfowl resting)", next: "res_60" },
{ label: "Fish Habitat Structure (Deepwater cover/spawning)", next: "res_59" }
]
},
"q_passage": {
type: "scenario_gate",
shape: "blue-diamond",
title: "Fence Retrofit, Marker & Escape Structure Type",
text: "Select the wildlife passage or collision-prevention structure:",
options: [
{ label: "Escape Ramp (Retrofit for livestock watering troughs/tanks)", next: "res_5" },
{ label: "Fence Markers, Vinyl Undersill (Collision visibility)", next: "res_6" },
{ label: "Fence Retrofit for Wildlife (Smooth wire / spacing modification)", next: "res_58" },
{ label: "Gate for Safe Movement of Ungulates", next: "res_78" }
]
},
"res_79": { type: "result", scenarioId: "649_1" },
"res_2": { type: "result", scenarioId: "649_2" },
"res_55": { type: "result", scenarioId: "649_3" },
"res_4": { type: "result", scenarioId: "649_4" },
"res_56": { type: "result", scenarioId: "649_5" },
"res_63": { type: "result", scenarioId: "649_6" },
"res_62": { type: "result", scenarioId: "649_7" },
"res_7": { type: "result", scenarioId: "649_8" },
"res_77": { type: "result", scenarioId: "649_9" },
"res_57": { type: "result", scenarioId: "649_10" },
"res_61": { type: "result", scenarioId: "649_11" },
"res_60": { type: "result", scenarioId: "649_12" },
"res_59": { type: "result", scenarioId: "649_13" },
"res_5": { type: "result", scenarioId: "649_14" },
"res_6": { type: "result", scenarioId: "649_15" },
"res_58": { type: "result", scenarioId: "649_16" },
"res_78": { type: "result", scenarioId: "649_17" },
"res_76": { type: "result", scenarioId: "649_18" }
}
},
  "657": {
    code: "657",
    startNode: "gate1",
    nodes: {
      "gate1": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 1: Historic Wetland Verification",
        text: "Was the site historically a natural wetland (verified by hydric soils and geomorphology) that is currently degraded or drained?",
        options: [
          { label: "No — Site Was Historically a Non-Wetland", next: "stop_nonwetland" },
          { label: "Yes — Verified Degraded / Drained Historic Wetland", next: "gate2" }
        ]
      },
      "stop_nonwetland": {
        type: "stop",
        shape: "red-hexagon",
        title: "DO NOT USE CODE 657",
        text: "Code 657 applies only to restoring degraded or drained historic wetlands.",
        action: "Use Wetland Creation (658) on historically non-wetland sites, Wetland Enhancement (659), or Constructed Wetland (656) for wastewater."
      },
      "gate2": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 2: Physical / Hydrologic Restoration Necessity",
        text: "Is ONLY annual water level manipulation or vegetation management needed (no earthwork or subsurface drain disabling required)?",
        options: [
          { label: "Yes — Only Annual Water or Vegetation Management Needed", next: "stop_mgmt" },
          { label: "No — Earthwork or Subsurface Drain Disabling Required", next: "capp_select" }
        ]
      },
      "stop_mgmt": {
        type: "stop",
        shape: "red-hexagon",
        title: "NO PHYSICAL OR HYDROLOGIC RESTORATION NEEDED (DO NOT USE 657)",
        text: "Code 657 is not used where wetland hydrology already exists and only ongoing management is required.",
        action: "Use Seasonal Water Management for Wildlife (646) or Wetland Wildlife Habitat Management (644)."
      },
      "capp_select": {
        type: "capp",
        shape: "yellow-diamond",
        title: "CAPP Narrative Code",
        text: "Select the applicable CAPP Narrative objective:",
        options: [
          { cappCode: "00N", next: "q_mech" },
          { cappCode: "01N", next: "q_mech" }
        ]
      },
      "q_mech": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Primary Hydrologic Restoration Mechanism",
        text: "Select the primary physical restoration method:",
        options: [
          { label: "Disable Subsurface Tile Drain System (Tile break & concrete cap)", next: "res_4" },
          { label: "Earthwork — Dry Soil Conditions (Standard dozer / excavator)", next: "q_dry_haul" },
          { label: "Earthwork — Saturated / Wet Soils or Histosols (Low-ground-pressure gear)", next: "q_wet_haul" }
        ]
      },
      "q_dry_haul": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Spoil / Borrow Hauling Requirement (Dry Soils)",
        text: "Is earthwork balanced onsite or does fill/spoil require offsite hauling?",
        options: [
          { label: "Onsite Cut/Fill (Fill dugouts/ditches or build ditch plugs onsite)", next: "res_2" },
          { label: "Offsite Haul (Haul excess levee spoil offsite or haul fill in)", next: "res_1" }
        ]
      },
      "q_wet_haul": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Spoil / Borrow Hauling Requirement (Saturated / Wet Soils)",
        text: "Is saturated earthwork balanced onsite or does spoil/fill require offsite hauling?",
        options: [
          { label: "Onsite Cut/Fill (Low-ground-pressure equipment onsite)", next: "res_3" },
          { label: "Offsite Haul (Low-ground-pressure equipment + offsite hauling)", next: "res_5" }
        ]
      },
      "res_4": { type: "result", scenarioId: "657_4" },
      "res_2": { type: "result", scenarioId: "657_2" },
      "res_1": { type: "result", scenarioId: "657_1" },
      "res_3": { type: "result", scenarioId: "657_3" },
      "res_5": { type: "result", scenarioId: "657_5" }
    }
  },

  "658": {
    code: "658",
    startNode: "gate1",
    nodes: {
      "gate1": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 1: Historic Non-Wetland Verification",
        text: "Was the site historically a natural or degraded wetland?",
        options: [
          { label: "Yes — Site Was Historically a Wetland", next: "stop_wetland" },
          { label: "No — Verified Historically Non-Wetland with Adequate Water Supply", next: "gate2" }
        ]
      },
      "stop_wetland": {
        type: "stop",
        shape: "red-hexagon",
        title: "DO NOT USE CODE 658",
        text: "Code 658 applies only to creating wetlands on sites that were historically non-wetlands.",
        action: "Use Wetland Restoration (657) on former/drained wetlands or Wetland Enhancement (659) on existing wetlands."
      },
      "gate2": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 2: Scope Exclusion Check",
        text: "Is the primary purpose agricultural wastewater treatment, livestock watering, or irrigation water storage?",
        options: [
          { label: "Yes — Wastewater Treatment, Livestock Watering, or Irrigation Storage", next: "stop_scope" },
          { label: "No — Ecological Wetland Functions & Wildlife Habitat", next: "q_basin" }
        ]
      },
      "stop_scope": {
        type: "stop",
        shape: "red-hexagon",
        title: "OUT OF SCOPE FOR CODE 658",
        text: "Code 658 is not intended for wastewater treatment, livestock watering, or irrigation water storage.",
        action: "Use Constructed Wetland (656) for agricultural wastewater or Pond (378) / Watering Facility (614) for water storage."
      },
      "q_basin": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Basin Depth & Soil Water-Holding Capacity",
        text: "Select the basin geometry and soil permeability condition:",
        options: [
          { label: "Shallow Vernal Pool (< 2 ft deep) on permeable soil requiring liner or compaction", next: "res_1" },
          { label: "Seasonal Wetland Excavation where natural soil holds seasonal hydrology", next: "res_3" }
        ]
      },
      "res_1": { type: "result", scenarioId: "658_1" },
      "res_3": { type: "result", scenarioId: "658_2" }
    }
  },

  "659": {
    code: "659",
    startNode: "gate1",
    nodes: {
      "gate1": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 1: Existing Wetland & Purpose Check",
        text: "Is the site historically a non-wetland OR intended for agricultural wastewater treatment?",
        options: [
          { label: "Yes — Historically Non-Wetland or Wastewater Treatment", next: "stop_nonwetland" },
          { label: "No — Existing Wetland Being Enhanced Beyond Natural Conditions", next: "gate2" }
        ]
      },
      "stop_nonwetland": {
        type: "stop",
        shape: "red-hexagon",
        title: "DO NOT USE CODE 659",
        text: "Code 659 applies only to enhancing existing wetlands beyond original natural conditions.",
        action: "Use Wetland Creation (658) on historically non-wetland sites or Constructed Wetland (656) for agricultural wastewater."
      },
      "gate2": {
        type: "gate",
        shape: "black-diamond",
        title: "Pre-Condition 2: Restoration vs. Enhancement Check",
        text: "Is the goal ONLY restoring historic natural conditions OR performing annual water/vegetation management?",
        options: [
          { label: "Yes — Only Restoring Historic Condition or Annual Management", next: "stop_restore" },
          { label: "No — Enhancing Specific Wetland Functions Beyond Natural Conditions", next: "q_mech" }
        ]
      },
      "stop_restore": {
        type: "stop",
        shape: "red-hexagon",
        title: "USE RESTORATION OR MANAGEMENT INSTEAD (DO NOT USE 659)",
        text: "Use Code 657 to return a degraded wetland to its historic condition, or 646/644 for ongoing management.",
        action: "Use Wetland Restoration (657), Seasonal Water Management for Wildlife (646), or Wetland Wildlife Habitat Management (644)."
      },
      "q_mech": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Primary Hydrologic / Topographic Enhancement Mechanism",
        text: "Select the physical enhancement method (verify functional trade-offs before enhancing):",
        options: [
          { label: "Daylight Tile Lines — Remove existing tile lines & create surface outlets", next: "res_1" },
          { label: "Earthwork — Dry Soil Conditions (Standard dozer / excavator)", next: "q_dry_haul" },
          { label: "Earthwork — Wet Soil Conditions (Low-ground-pressure gear)", next: "q_wet_haul" }
        ]
      },
      "q_dry_haul": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Spoil / Borrow Hauling Requirement (Dry Soil Earthwork)",
        text: "Is earthwork balanced onsite or does soil require offsite hauling?",
        options: [
          { label: "Onsite Cut/Fill (Spread spoil on adjacent uplands or fill ditches)", next: "res_2" },
          { label: "Offsite Haul (Haul excess soil offsite or haul fill in)", next: "res_4" }
        ]
      },
      "q_wet_haul": {
        type: "scenario_gate",
        shape: "blue-diamond",
        title: "Spoil / Borrow Hauling Requirement (Wet Soil Earthwork)",
        text: "Is wet-soil earthwork balanced onsite or does soil require offsite hauling?",
        options: [
          { label: "Onsite Cut/Fill (Low-ground-pressure equipment onsite)", next: "res_3" },
          { label: "Offsite Haul (Low-ground-pressure equipment + offsite hauling)", next: "res_5" }
        ]
      },
      "res_1": { type: "result", scenarioId: "659_1" },
"res_2": { type: "result", scenarioId: "659_2" },
"res_3": { type: "result", scenarioId: "659_3" },
"res_4": { type: "result", scenarioId: "659_4" },
"res_5": { type: "result", scenarioId: "659_5" }
}
}
};
