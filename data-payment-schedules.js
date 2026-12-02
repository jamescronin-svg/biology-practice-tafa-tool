// data-payment-schedules.js
// Annual Financial Assistance Rollover: NRCS National Payment Schedule Rates, Units & Criteria
// Drop in updated annual FY payment schedules here each October without modifying flowchart logic.

const PAYMENT_SCHEDULES = {
  fiscalYear: "FY26",
  scheduleLabel: "FY26 National NRCS Payment Schedule",
  scenarios: {
    // CPS 390 — Riparian Herbaceous Cover
    "390_1": {
      practice: "390",
      scenarioNum: "39",
      name: "Grass",
      unit: "ac",
      unitRate: 1026.38,
      typicalUnits: 0.5,
      typicalTotal: 513.19,
      criteria: "No-till or range drill seeding of site-adapted grasses.",
      om: "Defer grazing >= 2 yrs until established; control pests; inspect up-gradient erosion."
    },
    "390_2": {
      practice: "390",
      scenarioNum: "40",
      name: "Native Grass and Forbs",
      unit: "ac",
      unitRate: 1026.38,
      typicalUnits: 0.5,
      typicalTotal: 513.19,
      criteria: "Diverse native grass and forb mix with varying bloom times.",
      om: "Defer grazing >= 2 yrs; disturb <= 1/3 annually outside nesting season."
    },
    "390_3": {
      practice: "390",
      scenarioNum: "41",
      name: "Specialized Seed",
      unit: "ac",
      unitRate: 1443.13,
      typicalUnits: 0.5,
      typicalTotal: 721.57,
      criteria: "Higher-cost specialized native seed mix for specific ecological site or habitat needs.",
      om: "Defer grazing >= 2 yrs; control invasive species."
    },
    "390_4": {
      practice: "390",
      scenarioNum: "44",
      name: "Plugging and Seeding",
      unit: "ac",
      unitRate: 7038.68,
      typicalUnits: 0.5,
      typicalTotal: 3519.34,
      criteria: "Combined live sprigs/plugs and seeding for high-scour riparian zones.",
      om: "Defer grazing >= 2 yrs; inspect after high-flow events."
    },

    // CPS 420 — Wildlife Habitat Planting
    "420_1": {
      practice: "420",
      scenarioNum: "192",
      name: "Planting with Seedlings",
      unit: "sq ft",
      unitRate: 0.77,
      typicalUnits: 10890,
      typicalTotal: 8380.48,
      criteria: "Potted plants, plugs, or shrubs on <= 0.25 acre.",
      om: "Protect from grazing/mowing during establishment; manage disturbance outside nesting season."
    },
    "420_2": {
      practice: "420",
      scenarioNum: "257",
      name: "Interplanting with Potted Plants or Shrubs",
      unit: "sq ft",
      unitRate: 3.35,
      typicalUnits: 225,
      typicalTotal: 753.52,
      criteria: "Interplanting into existing herbaceous habitat for a missing life-need.",
      om: "Protect newly planted plugs/shrubs from browsing and weed competition."
    },
    "420_3": {
      practice: "420",
      scenarioNum: "303",
      name: "Planting with Plugs",
      unit: "sq ft",
      unitRate: 1.35,
      typicalUnits: 10890,
      typicalTotal: 14730.62,
      criteria: "Small-patch establishment using herbaceous plugs.",
      om: "Protect from grazing/mowing during establishment; schedule disturbance outside nesting season."
    },
    "420_4": {
      practice: "420",
      scenarioNum: "272",
      name: "Specialized Seeding and Plugging",
      unit: "ac",
      unitRate: 8514.32,
      typicalUnits: 1,
      typicalTotal: 8514.32,
      criteria: "High-quality nectar/pollen habitat (< 5 ac) combining seeding with plugs/shrubs.",
      om: "Protect from grazing/mowing during establishment; control invasive species."
    },
    "420_5": {
      practice: "420",
      scenarioNum: "302",
      name: "Low Species Diversity on Cropland, Foregone Income",
      unit: "ac",
      unitRate: 1012.70,
      typicalUnits: 5,
      typicalTotal: 5063.49,
      criteria: "Field-scale low-diversity wildlife seed mix on active cropland.",
      om: "Protect from grazing/mowing during establishment; manage disturbance outside nesting season."
    },
    "420_6": {
      practice: "420",
      scenarioNum: "271",
      name: "High Species Diversity on Cropland, Foregone Income",
      unit: "ac",
      unitRate: 1595.98,
      typicalUnits: 5,
      typicalTotal: 7979.92,
      criteria: "Field-scale high-diversity wildlife/pollinator mix on active cropland.",
      om: "Protect from grazing/mowing during establishment; manage disturbance outside nesting season."
    },
    "420_7": {
      practice: "420",
      scenarioNum: "193",
      name: "Specialized Habitat Requirements on Cropland, Foregone Income",
      unit: "ac",
      unitRate: 2362.73,
      typicalUnits: 5,
      typicalTotal: 11813.64,
      criteria: "Field-scale specialized seed mix for targeted wildlife species on active cropland.",
      om: "Protect from grazing/mowing during establishment; manage disturbance outside nesting season."
    },
    "420_8": {
      practice: "420",
      scenarioNum: "301",
      name: "Low Species Diversity on Non-Cropland",
      unit: "ac",
      unitRate: 406.91,
      typicalUnits: 5,
      typicalTotal: 2034.56,
      criteria: "Field-scale low-diversity wildlife seed mix on fallow or non-cropland.",
      om: "Protect from grazing/mowing during establishment; manage disturbance outside nesting season."
    },
    "420_9": {
      practice: "420",
      scenarioNum: "299",
      name: "High Species Diversity on Fallow or Non-Cropland",
      unit: "ac",
      unitRate: 885.06,
      typicalUnits: 5,
      typicalTotal: 4425.31,
      criteria: "Field-scale high-diversity wildlife/pollinator mix on fallow or non-cropland.",
      om: "Protect from grazing/mowing during establishment; manage disturbance outside nesting season."
    },
    "420_10": {
      practice: "420",
      scenarioNum: "300",
      name: "Specialized Habitat Requirements on Non-Cropland",
      unit: "ac",
      unitRate: 1862.08,
      typicalUnits: 5,
      typicalTotal: 9310.39,
      criteria: "Field-scale specialized seed mix on non-cropland.",
      om: "Protect from grazing/mowing during establishment; manage disturbance outside nesting season."
    },

    // CPS 422 — Hedgerow Planting
    "422_1": {
      practice: "422",
      scenarioNum: "29",
      name: "Grasses for Poultry House Air Quality Mitigation",
      unit: "ft",
      unitRate: 3.23,
      typicalUnits: 180,
      typicalTotal: 581.09,
      criteria: "Tall warm-season/stiff grasses planted down-wind of poultry house exhaust fans.",
      om: "Maintain >= 3 ft height; prevent weed invasion and protect from equipment damage."
    },
    "422_2": {
      practice: "422",
      scenarioNum: "30",
      name: "Wildlife Hedgerow, High Labor",
      unit: "ft",
      unitRate: 3.32,
      typicalUnits: 800,
      typicalTotal: 2656.92,
      criteria: "Multi-species woody linear wildlife cover hand-planted on rugged terrain.",
      om: "Protect from unwanted fire & grazing; rejuvenate <= 1/3 length/width outside nesting season."
    },
    "422_3": {
      practice: "422",
      scenarioNum: "31",
      name: "Wildlife Hedgerow, Low Labor",
      unit: "ft",
      unitRate: 2.35,
      typicalUnits: 800,
      typicalTotal: 1875.97,
      criteria: "Multi-species woody linear wildlife cover machine-planted on accessible terrain.",
      om: "Protect from unwanted fire & grazing; rejuvenate <= 1/3 length/width outside nesting season."
    },
    "422_4": {
      practice: "422",
      scenarioNum: "32",
      name: "Beetle Bank",
      unit: "ft",
      unitRate: 1.92,
      typicalUnits: 750,
      typicalTotal: 1442.20,
      criteria: "Raised linear earth mound planted with perennial bunchgrasses for overwintering predatory insects. Protect from pesticide drift (Agronomy Tech Note 9).",
      om: "Protect from tillage, unwanted fire, and pesticide drift; renovate in sections outside overwintering periods."
    },

    // CPS 643 — Restoration of Rare or Declining Natural Communities
    "643_1": {
      practice: "643",
      scenarioNum: "5",
      name: "Shallow Micro-Topographic Features",
      unit: "ac",
      unitRate: 60.98,
      typicalUnits: 20,
      typicalTotal: 1219.54,
      criteria: "Create 2-6 in. micro-topography using normal farming equipment.",
      om: "Follow post-restoration monitoring schedule; control reinvasion by noxious/invasive species."
    },
    "643_2": {
      practice: "643",
      scenarioNum: "6",
      name: "Deep Micro-Topographic Features",
      unit: "ac",
      unitRate: 166.90,
      typicalUnits: 20,
      typicalTotal: 3337.99,
      criteria: "Create 6-12 in. micro-topography using heavy equipment.",
      om: "Follow post-restoration monitoring schedule; control reinvasion by noxious/invasive species."
    },
    "643_3": {
      practice: "643",
      scenarioNum: "221",
      name: "Beaver Dam Analogues or PALS",
      unit: "lin ft",
      unitRate: 57.05,
      typicalUnits: 400,
      typicalTotal: 22818.24,
      criteria: "Low-tech woody stream/floodplain structures to kick-start natural hydrologic processes.",
      om: "Inspect structures after high-flow events; add woody material as needed for adaptive management."
    },
    "643_4": {
      practice: "643",
      scenarioNum: "226",
      name: "Rock Structure",
      unit: "cu yd",
      unitRate: 926.36,
      typicalUnits: 4.5,
      typicalTotal: 4168.64,
      criteria: "Low-tech rock structures (Zuni bowls, one-rock dams, rock rundowns) to arrest headcuts and reconnect floodplains.",
      om: "Inspect rock structures after major runoff events and reset displaced stone."
    },
    "643_5": {
      practice: "643",
      scenarioNum: "247",
      name: "Bagged Dredging, Spat on Shell",
      unit: "ac",
      unitRate: 21937.35,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Subtidal oyster reef restoration without harvest using bagged spat-on-shell.",
      om: "Prohibit harvest; conduct scheduled reef monitoring."
    },
    "643_6": {
      practice: "643",
      scenarioNum: "289",
      name: "Barge Crane",
      unit: "ac",
      unitRate: 24843.80,
typicalUnits: null,
typicalTotal: null,
criteria: "Subtidal oyster reef restoration deployed via barge crane without harvest.",
om: "Prohibit harvest; conduct scheduled reef monitoring."
},
"643_7": {
practice: "643",
scenarioNum: "352",
name: "Restoration, Planted Shells on New Site",
unit: "ac",
unitRate: 19332.73,
typicalUnits: null,
typicalTotal: null,
criteria: "Subtidal oyster reef establishment on new site without harvest.",
om: "Prohibit harvest; conduct scheduled reef monitoring."
},
"643_8": {
practice: "643",
scenarioNum: "310",
name: "Restoration, Spat on Shell Only",
unit: "tote",
unitRate: 1234.49,
typicalUnits: 60,
typicalTotal: 74069.18,
criteria: "Tote-based deployment of spat-on-shell on shallow subtidal soils without harvest.",
om: "Prohibit harvest; conduct scheduled reef monitoring."
},
"643_9": {
practice: "643",
scenarioNum: "331",
name: "Restoration, Communities with Shell Only",
unit: "tote",
unitRate: 76.87,
typicalUnits: 90,
typicalTotal: 6918.71,
criteria: "Tote-based deployment of cultch shell without harvest.",
om: "Prohibit harvest; conduct scheduled reef monitoring."
},
"643_10": {
practice: "643",
scenarioNum: "436 & 457",
name: "Oyster Bar, Spat on Cultch",
unit: "ac-in",
unitRate: 7075.30,
typicalUnits: null,
typicalTotal: null,
customDisplay: "Scenarios 436 & 457 — Oyster Bar, Spat on Cultch (Base $15,284.22 + Impl. $7,075.30/ac-in)",
criteria: "Oyster bar base preparation and spat-on-cultch implementation without harvest.",
om: "Prohibit harvest; monitor spat recruitment and reef elevation."
},
"643_11": {
practice: "643",
scenarioNum: "478 & 499",
name: "Oyster Bar, No Spat on Cultch",
unit: "ac-in",
unitRate: 6002.24,
typicalUnits: null,
typicalTotal: null,
customDisplay: "Scenarios 478 & 499 — Oyster Bar, No Spat on Cultch (Base $2,636.66 + Impl. $6,002.24/ac-in)",
criteria: "Oyster bar base preparation and cultch implementation without harvest.",
om: "Prohibit harvest; monitor natural spat recruitment and reef elevation."
},
"643_12": {
practice: "643",
scenarioNum: "373, 394 & 415",
name: "Oyster Reef Monitoring",
unit: "job",
unitRate: 3574.81,
typicalUnits: null,
typicalTotal: null,
customDisplay: "Scenarios 373, 394 & 415 — Oyster Reef Monitoring (Yr 1: $3,574.81 | Yr 2: $7,452.39 | Yr 3: $12,071.11)",
criteria: "Post-restoration oyster reef biological and structural monitoring across Years 1-3.",
om: "Submit annual monitoring data for adaptive management."
},
// CPS 645 — Wildlife Habitat Management
"645_1": {
practice: "645",
scenarioNum: "327",
name: "Non-Cropland",
unit: "ac",
unitRate: 449.35,
typicalUnits: 10,
typicalTotal: 4493.45,
criteria: "Mowing, disking, cultipacking, fertilizer, and annual wildlife seed on non-cropland.",
om: "Re-evaluate WHEG post-treatment; adjust timing/intensity to avoid wildlife/nest mortality."
},
"645_2": {
practice: "645",
scenarioNum: "392",
name: "Cropland, Foregone Income",
unit: "ac",
unitRate: 694.58,
typicalUnits: 10,
typicalTotal: 6945.80,
criteria: "Planting annual wildlife forage/cover on cropland in lieu of a cash crop.",
om: "Re-evaluate WHEG post-treatment; maintain cover through target wildlife use window."
},
"645_3": {
practice: "645",
scenarioNum: "393",
name: "Cropland, without Foregone Income",
unit: "ac",
unitRate: 223.62,
typicalUnits: 10,
typicalTotal: 2236.20,
criteria: "Establishing annual wildlife forage/cover outside the cash-crop season.",
om: "Re-evaluate WHEG post-treatment; adjust timing to avoid nesting mortality."
},
"645_4": {
practice: "645",
scenarioNum: "586",
name: "Mowing",
unit: "ac",
unitRate: 327.33,
typicalUnits: 2,
typicalTotal: 654.65,
criteria: "Rotational mowing to set back woody succession and increase structural diversity.",
om: "Schedule mowing outside primary nesting and brood-rearing periods."
},
"645_5": {
practice: "645",
scenarioNum: "607",
name: "Disking",
unit: "ac",
unitRate: 204.93,
typicalUnits: 2,
typicalTotal: 409.86,
criteria: "Strip or block disking to expose bare ground and stimulate annual forbs.",
om: "Avoid steep slopes prone to erosion; schedule outside nesting season."
},
"645_6": {
practice: "645",
scenarioNum: "628",
name: "Delayed Harvest, Silage-Corn Rotation",
unit: "ac",
unitRate: 815.04,
typicalUnits: 20,
typicalTotal: 16300.81,
criteria: "Delay forage harvest in silage-corn rotations to prevent grassland bird nest destruction.",
om: "Verify harvest deferral dates per state wildlife biology guidelines."
},
"645_7": {
practice: "645",
scenarioNum: "397",
name: "Adjustable-Wire / Lay-Down Fence & Gates",
unit: "lin ft",
unitRate: 0.12,
typicalUnits: 5280,
typicalTotal: 633.57,
criteria: "Game camera monitoring and seasonal wire/gate adjustments for ungulate/wildlife movement.",
om: "Log seasonal wire drop/raise dates and maintain fence tension."
},
"645_8": {
practice: "645",
scenarioNum: "398",
name: "Turbo Fladry Carnivore Deterrent Fence, Year One",
unit: "lin ft",
unitRate: 1.95,
typicalUnits: 5280,
typicalTotal: 10306.86,
criteria: "Materials, installation, energizer upkeep, and seasonal takedown for carnivore deterrence.",
om: "Check voltage and flag spacing weekly; remove and store cleanly at season end."
},
"645_9": {
practice: "645",
scenarioNum: "399",
name: "Turbo Fladry Carnivore Deterrent Fence, Years 2-5",
unit: "lin ft",
unitRate: 0.55,
typicalUnits: 5280,
typicalTotal: 2882.54,
criteria: "Seasonal re-installation, monitoring, and takedown in Years 2 through 5.",
om: "Inspect flags and polywire before each deployment; maintain energizer charge."
},
// CPS 646 — Seasonal Water Management for Wildlife
"646_1": {
practice: "646",
scenarioNum: "3",
name: "Capture Water, High Labor Inputs Required",
unit: "ac",
unitRate: 53.82,
typicalUnits: 75,
typicalTotal: 4036.22,
criteria: "Gravity-captured seasonal water on sites with high beaver activity or complex adjustments.",
om: "Install visible depth gauge; log depth weekly; inspect structures/beaver activity; execute planned drawdown."
},
"646_2": {
practice: "646",
scenarioNum: "4",
name: "Capture Water, Low Labor Inputs Required",
unit: "ac",
unitRate: 30.54,
typicalUnits: 75,
typicalTotal: 2290.70,
criteria: "Gravity-captured seasonal water on sites with low maintenance needs.",
om: "Install visible depth gauge; log depth weekly; execute planned drawdown."
},
"646_3": {
practice: "646",
scenarioNum: "5",
name: "Pump Water, High Labor Inputs Required",
unit: "ac",
unitRate: 62.15,
typicalUnits: 75,
typicalTotal: 4661.54,
criteria: "Mechanically pumped seasonal water on sites with high beaver activity or control adjustments.",
om: "Install visible depth gauge; log depth 2x/week during pumping; execute planned drawdown."
},
"646_4": {
practice: "646",
scenarioNum: "6",
name: "Pump Water, Low Labor Inputs Required",
unit: "ac",
unitRate: 45.48,
typicalUnits: 75,
typicalTotal: 3410.90,
criteria: "Mechanically pumped seasonal water on sites with low maintenance needs.",
om: "Install visible depth gauge; log depth 2x/week during pumping; execute planned drawdown."
},
"646_5": {
practice: "646",
scenarioNum: "7",
name: "Pump Water on Cropland for Fish, Continual Flow",
unit: "ac",
unitRate: 118.26,
typicalUnits: 125,
typicalTotal: 14782.19,
criteria: "Continuous pumped water flow, levee maintenance, and fish passage on rice/cropland.",
om: "Monitor water temperature and dissolved oxygen (DO) regularly; maintain screens and levees."
},
    // CPS 647 — Early Successional Habitat Development-Management
    "647_1": {
      practice: "647",
      scenarioNum: "1",
      name: "Mowing",
      unit: "ac",
      unitRate: 327.33,
      typicalUnits: 2,
      typicalTotal: 654.65,
      criteria: "Rotational mowing of woody plants and dense grass to create structural diversity.",
      om: "Rotate treatments across adjacent blocks every 2-5 yrs; mow outside primary nesting season."
    },
    "647_2": {
      practice: "647",
      scenarioNum: "2",
      name: "Disking",
      unit: "ac",
      unitRate: 204.93,
      typicalUnits: 2,
      typicalTotal: 409.86,
      criteria: "Light strip/block disking at field edges or odd areas to stimulate native annual forbs.",
      om: "Rotate strips every 2-5 yrs; follow contour on sloping ground; disk outside nesting season."
    },
    "647_3": {
      practice: "647",
      scenarioNum: "49",
      name: "Edge Feathering",
      unit: "ac",
      unitRate: 808.55,
      typicalUnits: 1,
      typicalTotal: 808.55,
      criteria: "Felling/hinging trees along a 30-50 ft wide forest-to-field transition zone.",
      om: "Maintain soft shrub/herbaceous edge via periodic selective cutting every 3-5 yrs outside nesting season."
    },
    "647_4": {
      practice: "647",
      scenarioNum: "70",
      name: "Creating Early Successional Habitat in Overgrown Scrub-Shrub",
      unit: "ac",
      unitRate: 1490.52,
      typicalUnits: 2,
      typicalTotal: 2981.03,
      criteria: "Mechanical mulching or brush cutting to rejuvenate overgrown scrub-shrub stands.",
      om: "Rotate block treatments every 3-5 yrs before canopy closure; avoid nesting periods."
    },
    "647_5": {
      practice: "647",
      scenarioNum: "91",
      name: "Forest Opening with Hand Tools",
      unit: "ac",
      unitRate: 1862.80,
      typicalUnits: 2,
      typicalTotal: 3725.60,
      criteria: "Creating forest openings using chainsaws and targeted stump herbicide treatment.",
      om: "Control invasive sprouts; re-treat openings on a 3-5 yr rotation outside nesting season."
    },
    "647_6": {
      practice: "647",
      scenarioNum: "112",
      name: "Forest Opening with Machinery",
      unit: "ac",
      unitRate: 2006.66,
      typicalUnits: 2,
      typicalTotal: 4013.31,
      criteria: "Creating forest openings using heavy machinery (dozer/brush cutter).",
      om: "Stabilize disturbed soil if needed; maintain early successional stage every 3-5 yrs."
    },

    // CPS 649 — Structures for Wildlife
    "649_1": {
      practice: "649",
      scenarioNum: "79",
      name: "Nesting Box, Small, without Pole",
      unit: "each",
      unitRate: 55.46,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Small cavity-nester box mounted on existing tree or structure.",
      om: "Clean out and inspect annually outside nesting season."
    },
    "649_2": {
      practice: "649",
      scenarioNum: "2",
      name: "Nesting Box, Small, with Wood Pole",
      unit: "each",
      unitRate: 86.55,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Small nesting box mounted on wood pole without predator deterrent.",
      om: "Clean out and inspect pole stability annually outside nesting season."
    },
    "649_3": {
      practice: "649",
      scenarioNum: "55",
      name: "Nesting Box, Large",
      unit: "each",
      unitRate: 144.06,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Large box mounted to tree/building for wood ducks, owls, or bats.",
      om: "Clean out, replenish shavings, and inspect hardware annually outside nesting season."
    },
    "649_4": {
      practice: "649",
      scenarioNum: "4",
      name: "Nesting Box/Raptor Perch w/ Pole, or Underground Structure",
      unit: "each",
      unitRate: 333.03,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Steel pole with predator deterrent or underground burrowing owl structure.",
      om: "Inspect predator deterrent, pole/tunnel integrity, and clean outside nesting season."
    },
    "649_5": {
      practice: "649",
      scenarioNum: "56",
      name: "Artificial Raptor Perch or Platform",
      unit: "each",
      unitRate: 1183.02,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Pole-mounted raptor perch or osprey/eagle nesting platform.",
      om: "Inspect pole stability and platform hardware annually outside breeding season."
    },
    "649_6": {
      practice: "649",
      scenarioNum: "63",
      name: "Tree Structure for Raptors or Owls",
      unit: "each",
      unitRate: 1437.12,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Live or dead tree crown cut and reshaped into a raptor/owl nest platform.",
      om: "Monitor structural soundness and wildlife use annually."
    },
    "649_7": {
      practice: "649",
      scenarioNum: "62",
      name: "Snag Creation and Single Hinge Cut",
      unit: "each",
      unitRate: 16.64,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Girdling or hinge-cutting a single tree to create standing deadwood cavity habitat.",
      om: "Avoid locations near trails, fences, or buildings where falling limbs pose hazards."
    },
    "649_8": {
      practice: "649",
      scenarioNum: "7",
      name: "Brush Pile and Hinge Cut, Small",
      unit: "each",
      unitRate: 45.41,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "10x20 ft brush pile built from 2-3 trees (< 12 in. diameter).",
      om: "Replenish brush as material settles; keep clear of firebreaks."
    },
    "649_9": {
      practice: "649",
      scenarioNum: "77",
      name: "Brush Pile and Hinge Cut, Large",
      unit: "each",
      unitRate: 196.02,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "30x50 ft brush pile built from 5-10 trees (>= 12 in. diameter).",
      om: "Replenish brush as material settles; keep clear of firebreaks."
    },
    "649_10": {
      practice: "649",
      scenarioNum: "57",
      name: "Downed Habitat Log",
      unit: "each",
      unitRate: 167.77,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Large woody log placed for reptile/amphibian basking and small mammal cover.",
      om: "Verify anchoring in floodplain/riparian areas so logs do not obstruct culverts."
    },
    "649_11": {
      practice: "649",
      scenarioNum: "61",
      name: "Hibernacula or Rock Structure",
      unit: "each",
      unitRate: 1839.95,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Excavated or above-ground rock/woody hibernaculum for reptiles/amphibians.",
      om: "Keep access openings clear of dense woody encroachment and sediment."
    },
    "649_12": {
      practice: "649",
      scenarioNum: "60",
      name: "Floating Basking Structure",
      unit: "each",
      unitRate: 267.57,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Anchored floating raft/log for turtles and waterfowl.",
      om: "Check anchor lines and flotation seasonally; remove before ice damage if applicable."
    },
    "649_13": {
      practice: "649",
      scenarioNum: "59",
      name: "Fish Habitat Structure",
      unit: "each",
      unitRate: 920.11,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Submerged woody or engineered structure providing deepwater fish cover/spawning.",
      om: "Verify anchoring and ensure structures do not interfere with water control outlets."
    },
    "649_14": {
      practice: "649",
      scenarioNum: "5",
      name: "Escape Ramp",
      unit: "each",
      unitRate: 94.16,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Wildlife escape ramp installed inside livestock watering troughs or tanks.",
      om: "Inspect ramp attachment and keep surface free of heavy algae buildup."
    },
    "649_15": {
      practice: "649",
      scenarioNum: "6",
      name: "Fence Markers, Vinyl Undersill",
      unit: "ft",
      unitRate: 0.24,
      typicalUnits: 1320,
      typicalTotal: 321.99,
      criteria: "High-visibility vinyl markers clipped to top fence wires to prevent bird collisions.",
      om: "Replace missing or UV-damaged markers during annual fence checks."
    },
    "649_16": {
      practice: "649",
      scenarioNum: "58",
      name: "Fence Retrofit for Wildlife",
      unit: "lin ft",
      unitRate: 1.92,
      typicalUnits: 1320,
      typicalTotal: 2530.31,
      criteria: "Modifying existing barbed/woven wire to wildlife-friendly height and smooth bottom wire.",
      om: "Maintain proper wire height and tension during seasonal livestock checks."
    },
    "649_17": {
      practice: "649",
      scenarioNum: "78",
      name: "Gate for Safe Movement of Ungulates",
      unit: "each",
      unitRate: 1535.75,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Specialized wildlife-passable gate installed along migration/movement corridors.",
      om: "Keep gate latch/swing operational and clear of brush or snow buildup."
    },
    "649_18": {
      practice: "649",
      scenarioNum: "76",
      name: "12 Foot Electric Mat, Large, Carnivore Deterrent",
      unit: "each",
      unitRate: 4659.24,
      typicalUnits: null,
      typicalTotal: null,
      criteria: "Electrified ground mat installed across access openings to deter large carnivores.",
      om: "Maintain energizer voltage and keep mat surface free of weeds, mud, and debris."
    },

    // CPS 657 — Wetland Restoration
    "657_1": {
      practice: "657",
      scenarioNum: "1",
      name: "Dry Sediment Removal, Offsite",
      unit: "cu yd",
      unitRate: 7.86,
      typicalUnits: 3000,
      typicalTotal: 23571.58,
      criteria: "Dry earthwork requiring offsite hauling of levee spoil or imported fill.",
    om: "Inspect restored basin and embankments after major storms; control invasive species."
},
"657_2": {
practice: "657",
scenarioNum: "2",
name: "Sediment Removal/Ditch Plugs/Fill, Dry Soil",
unit: "cu yd",
unitRate: 5.63,
typicalUnits: 2016,
typicalTotal: 11348.90,
criteria: "Onsite earthwork in dry conditions to fill ditches/dugouts or construct ditch plugs.",
om: "Inspect ditch plugs and embankments after major storms; maintain upland buffers."
},
"657_3": {
practice: "657",
scenarioNum: "3",
name: "Sediment Removal/Ditch Plugs/Fill, Saturated Soils",
unit: "cu yd",
unitRate: 6.04,
typicalUnits: 2420,
typicalTotal: 14620.61,
criteria: "Onsite earthwork in saturated soils/histosols using specialized low-ground-pressure equipment.",
om: "Inspect ditch plugs and water levels post-storm; monitor wetland plant establishment."
},
"657_4": {
practice: "657",
scenarioNum: "4",
name: "Tile Break",
unit: "cu yd",
unitRate: 4.79,
typicalUnits: 400,
typicalTotal: 1917.39,
criteria: "Remove subsurface drainage tile (~3 lin ft per 2 cu yd at 3 ft depth) and cap ends with concrete.",
om: "Inspect tile break locations for sinkholes or blowouts after heavy rain; control invasive plants."
},
"657_5": {
practice: "657",
scenarioNum: "5",
name: "Wet Sediment Removal, Offsite",
unit: "cu yd",
unitRate: 9.41,
typicalUnits: 2000,
typicalTotal: 18828.01,
criteria: "Wet/saturated earthwork with offsite hauling using specialized equipment.",
om: "Inspect restored basin and outlets post-storm; control invasive wetland plants."
},
// CPS 658 — Wetland Creation
"658_1": {
practice: "658",
scenarioNum: "1",
name: "Vernal Pool Creation with Liner",
unit: "cu yd",
unitRate: 15.34,
typicalUnits: 200,
typicalTotal: 3068.03,
criteria: "Excavate shallow vernal pool (< 2 ft deep; ~15 sq ft/cu yd), install liner or compact, and replace topsoil.",
om: "Prevent deep tillage or hoof/equipment puncture of clay/synthetic liners; inspect outlets post-storm."
},
"658_2": {
practice: "658",
scenarioNum: "3",
name: "Wetland Excavation for Wildlife",
unit: "cu yd",
unitRate: 5.64,
typicalUnits: 1000,
typicalTotal: 5637.73,
criteria: "Excavate seasonal wetland basin in upland area and spread spoil on adjacent uplands.",
om: "Inspect embankments and outlets after major storms; control invasive weeds; maintain upland buffers."
},
// CPS 659 — Wetland Enhancement
"659_1": {
practice: "659",
scenarioNum: "1",
name: "Daylight Tile Lines",
unit: "cu yd",
unitRate: 4.45,
typicalUnits: 200,
typicalTotal: 889.89,
criteria: "Remove subsurface tile lines (~3 lin ft/cu yd at 3 ft depth) and create surface outlets.",
om: "Inspect daylighted surface outlets for erosion/headcutting after storms; maintain upland buffers."
},
"659_2": {
practice: "659",
scenarioNum: "2",
name: "Earthwork, Dry Soil Conditions",
unit: "cu yd",
unitRate: 5.63,
typicalUnits: 2016,
typicalTotal: 11348.90,
criteria: "Dry-soil earthwork to enlarge wetland footprint, add topographic complexity, or fill ditches onsite.",
om: "Inspect embankments, outlets, and water control structures after storms; control invasive species."
},
"659_3": {
practice: "659",
scenarioNum: "3",
name: "Earthwork, Wet Soil Conditions",
unit: "cu yd",
unitRate: 6.04,
typicalUnits: 2420,
typicalTotal: 14620.61,
criteria: "Wet-soil earthwork using specialized low-ground-pressure equipment onsite.",
om: "Inspect embankments and outlets post-storm; monitor wetland plant establishment."
},
"659_4": {
practice: "659",
scenarioNum: "4",
name: "Earthwork Dry Soil, Offsite",
unit: "cu yd",
unitRate: 7.86,
typicalUnits: 3000,
typicalTotal: 23571.58,
criteria: "Dry-soil earthwork with offsite soil hauling to enhance wetland capacity/topography.",
om: "Inspect embankments and outlets after storms; maintain upland vegetative buffers."
},
"659_5": {
practice: "659",
scenarioNum: "5",
name: "Earthwork Wet Soil, Offsite",
unit: "cu yd",
unitRate: 8.89,
typicalUnits: 2000,
typicalTotal: 17780.72,
criteria: "Wet-soil earthwork with offsite soil hauling using specialized low-ground-pressure equipment.",
om: "Inspect embankments and outlets post-storm; control invasive wetland plants."
}
}
};
