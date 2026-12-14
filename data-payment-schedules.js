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
// CPS 391 — Riparian Forest Buffer
    "391_1": { practice: "391", scenarioNum: "59", name: "Riparian Forest Buffer, Less Than or Equal to 1 Acre", unit: "ac", unitRate: 4994.42, typicalUnits: 1, typicalTotal: 4994.42, criteria: "Woody riparian corridor <= 1 ac.", om: "Control weeds/browse; exclude livestock; verify ESD-For & ESD-WBio concurrence." },
    "391_2": { practice: "391", scenarioNum: "80", name: "Bareroot Seedlings", unit: "ac", unitRate: 2567.38, typicalUnits: 3, typicalTotal: 7702.12, criteria: "Machine or hand bareroot planting > 1 ac.", om: "Control competing vegetation 3-5 yrs; replace mortality below target stocking." },
    "391_3": { practice: "391", scenarioNum: "101", name: "Natural Regeneration with Limited Tree Planting", unit: "ac", unitRate: 948.50, typicalUnits: 1, typicalTotal: 948.50, criteria: "Existing native seed/sprout source supplemented with targeted planting.", om: "Suppress invasives; verify stem density." },
    "391_4": { practice: "391", scenarioNum: "122", name: "Small Containers with Tree Shelters", unit: "ac", unitRate: 4817.75, typicalUnits: 3, typicalTotal: 14453.24, criteria: "Containerized stock with shelters under moderate browse.", om: "Maintain stakes/tubes; remove shelters before stem girdling." },
    "391_5": { practice: "391", scenarioNum: "143", name: "Hand Planted Trees-Shrubs with Tall Protective Wire Mesh Cages", unit: "each", unitRate: 88.64, typicalUnits: 220, typicalTotal: 19500.45, criteria: "Severe beaver, elk, or moose browse.", om: "Inspect wire cages after floods; remove before girdling." },

    // CPS 395 — Stream Habitat Improvement
    "395_1": { practice: "395", scenarioNum: "1", name: "Riparian Zone, Forested", unit: "ac", unitRate: 12085.01, typicalUnits: 2, typicalTotal: 24170.03, criteria: "Degraded reach (SVAP < 5); do not double-count standalone 390/391.", om: "Inspect after bankfull flows; control invasives." },
    "395_2": { practice: "395", scenarioNum: "2", name: "Instream Structure, Low Complexity", unit: "ac", unitRate: 29050.41, typicalUnits: 1, typicalTotal: 29050.41, criteria: "Degraded reach (SVAP < 5); bankfull width x reach length.", om: "Inspect anchoring post-flood; verify AOP." },
    "395_3": { practice: "395", scenarioNum: "4", name: "Rock and Wood Structure", unit: "ac", unitRate: 40925.78, typicalUnits: 1, typicalTotal: 40925.78, criteria: "Degraded reach (SVAP < 5); complex rock-wood habitat.", om: "Inspect rock/wood keys post-flood." },
    "395_4": { practice: "395", scenarioNum: "6", name: "Habitat, Backwater Refuge", unit: "each", unitRate: 1387.09, typicalUnits: 1, typicalTotal: 1387.09, criteria: "Degraded reach (SVAP < 5); off-channel thermal/flow refuge.", om: "Keep inlet/outlet connected across target flows." },
    "395_5": { practice: "395", scenarioNum: "7", name: "Rock or Wood Structure, Less Than or Equal to 80 Tons", unit: "each", unitRate: 10625.04, typicalUnits: 1, typicalTotal: 10625.04, criteria: "Degraded reach (SVAP < 5); discrete structure <= 80 tons.", om: "Inspect anchoring after high water." },
    "395_6": { practice: "395", scenarioNum: "45", name: "Fish Barrier", unit: "cu yd", unitRate: 10481.43, typicalUnits: 5, typicalTotal: 52407.15, criteria: "Intact native reach (SVAP > 5); intentional isolation from non-natives.", om: "Inspect crest, apron, and bypass risk; document intent vs. 396." },

    // CPS 396 — Aquatic Organism Passage
    "396_1": { practice: "396", scenarioNum: "1", name: "Removal, Concrete Dam", unit: "cu yd", unitRate: 218.90, typicalUnits: 250, typicalTotal: 54726.00, criteria: "Concrete dam barrier removal (ESD-AqEco & CED-HE).", om: "Monitor headcut migration and bank adjustment." },
    "396_2": { practice: "396", scenarioNum: "82", name: "Removal, Earthen Dam", unit: "cu yd", unitRate: 93.57, typicalUnits: 500, typicalTotal: 46784.68, criteria: "Earthen embankment barrier removal.", om: "Stabilize disturbed banks (342/390/391)." },
    "396_3": { practice: "396", scenarioNum: "83", name: "Removal, Passage Barriers", unit: "cu yd", unitRate: 169.64, typicalUnits: 200, typicalTotal: 33928.09, criteria: "Weir, sill, or non-dam barrier removal.", om: "Verify thalweg continuity after floods." },
    "396_4": { practice: "396", scenarioNum: "75", name: "Bridge", unit: "sq ft", unitRate: 281.02, typicalUnits: 480, typicalTotal: 134888.49, criteria: "AOP-driven full-span crossing (deck area).", om: "Clear abutment debris; inspect scour." },
    "396_5": { practice: "396", scenarioNum: "76", name: "Crossing, Low Water", unit: "cu yd", unitRate: 960.42, typicalUnits: 60, typicalTotal: 57625.32, criteria: "AOP-compatible vented/embedded low-water crossing.", om: "Clear vents after storms." },
    "396_6": { practice: "396", scenarioNum: "77", name: "Culvert, Bottomless, Galvanized Steel", unit: "sq ft", unitRate: 167.36, typicalUnits: 410, typicalTotal: 68617.07, criteria: "Natural bed continuity (span x length).", om: "Inspect footings and inlet debris." },
    "396_7": { practice: "396", scenarioNum: "189", name: "Culvert, Bottomless, Aluminum, Corrosive or Harsh Environments", unit: "sq ft", unitRate: 209.11, typicalUnits: 410, typicalTotal: 85735.30, criteria: "Corrosive/brackish water bottomless arch (span x length).", om: "Inspect footings and corrosion." },
    "396_8": { practice: "396", scenarioNum: "78", name: "Culvert, Concrete Box", unit: "sq ft", unitRate: 51.76, typicalUnits: 1440, typicalTotal: 74531.18, criteria: "Embedded box culvert (cross-sectional area x length).", om: "Verify bed retention inside barrel." },
    "396_9": { practice: "396", scenarioNum: "79", name: "Culvert, Corrugated Metal Pipe", unit: "DIF", unitRate: 10.93, typicalUnits: 3840, typicalTotal: 41980.86, criteria: "AOP-sized embedded CMP.", om: "Check outlet drop and substrate retention." },
    "396_10": { practice: "396", scenarioNum: "80", name: "Fishway, Nature-Like", unit: "ac", unitRate: 119829.56, typicalUnits: 1, typicalTotal: 119829.56, criteria: "Roughened ramp or bypass channel.", om: "Inspect boulder spacing and low-flow thalweg." },
    "396_11": { practice: "396", scenarioNum: "81", name: "Ladder, Concrete", unit: "ft", unitRate: 21409.31, typicalUnits: 20, typicalTotal: 428186.11, criteria: "Engineered technical fishway.", om: "Clear baffles/trash racks; verify attraction flow." },
    "396_12": { practice: "396", scenarioNum: "84", name: "Screen, Paddlewheel", unit: "cfs", unitRate: 12554.67, typicalUnits: 5, typicalTotal: 62773.34, criteria: "Small gravity diversion fish screen.", om: "Check mesh, seals, and bypass flow." },
    "396_13": { practice: "396", scenarioNum: "85", name: "Screen, Rotating Drum", unit: "cfs", unitRate: 1589.76, typicalUnits: 75, typicalTotal: 119232.10, criteria: "Large gravity diversion fish screen.", om: "Verify drum drive, seals, and bypass velocity." },

    // CPS 397, 398, 399, 400 — Aquaculture & Pond Management
    "397_1": { practice: "397", scenarioNum: "33", name: "Pond, Aquaculture", unit: "ac", unitRate: 33238.17, typicalUnits: 1, typicalTotal: 33238.17, criteria: "Earthwork only (CED-CCE & ESD-AqEco); pair 587 + 342 (+ 520/521 if seepage).", om: "Manage discharge nutrients/pathogens/temp (CPPE -2) and prevent escapes." },
    "398_1": { practice: "398", scenarioNum: "14", name: "Raceway, Single", unit: "cu ft", unitRate: 29.04, typicalUnits: 2100, typicalTotal: 60985.79, criteria: "Intensive tank/raceway (ESD-AqEco & CED-DE); pair 587/533/606/642.", om: "Manage solids/effluent (634) and thermal discharge (CPPE -1)." },
    "399_1": { practice: "399", scenarioNum: "51", name: "Aeration, Subsurface", unit: "ac", unitRate: 4837.68, typicalUnits: 1, typicalTotal: 4837.68, criteria: "Existing pond with stratification or low DO.", om: "Ramp startup gradually to avoid turnover fish kills." },
    "399_2": { practice: "399", scenarioNum: "52", name: "Depth Management", unit: "ac", unitRate: 5452.68, typicalUnits: 1, typicalTotal: 5452.68, criteria: "Existing pond needing deep refuge or littoral shelves.", om: "Dispose spoil outside wetlands; seed upland spoil (342)." },
    "399_3": { practice: "399", scenarioNum: "53", name: "Structure, Habitat", unit: "ac", unitRate: 7033.36, typicalUnits: 1, typicalTotal: 7033.36, criteria: "Existing pond lacking cover or spawning substrate.", om: "Keep clear of outlets and spillways." },
    "400_1": { practice: "400", scenarioNum: "1", name: "Epifaunal Culture", unit: "each", unitRate: 0.15, typicalUnits: 50000, typicalTotal: 7682.40, criteria: "Surface/on-bottom gear; labor-only first-year monitoring.", om: "Bring fouled/damaged gear onshore for cleaning/disposal." },
    "400_2": { practice: "400", scenarioNum: "2", name: "Infaunal Culture", unit: "ac", unitRate: 5121.60, typicalUnits: 1, typicalTotal: 5121.60, criteria: "Seeded bottom beds; labor-only first-year monitoring.", om: "Bring fouled gear/netting onshore; avoid in-water disposal." },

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
   
    // CPS 578 — Stream Crossing
    "578_1": { practice: "578", scenarioNum: "1", name: "Hard Armored Low Water Crossing", unit: "sq ft", unitRate: 11.06, typicalUnits: 420, typicalTotal: 4645.84, criteria: "Riprap/concrete ford (CED-HE & ESD-AqEco); not an AOP fix.", om: "Prevent loitering (382/472/614; CPPE -2 pathogens)." },
    "578_2": { practice: "578", scenarioNum: "4", name: "Low Water Crossing", unit: "sq ft", unitRate: 9.88, typicalUnits: 420, typicalTotal: 4149.58, criteria: "Precast block/geocell/paver ford.", om: "Inspect approaches after storms; limit loafing." },
    "578_3": { practice: "578", scenarioNum: "6", name: "Culvert Installation", unit: "DIF", unitRate: 4.63, typicalUnits: 1200, typicalTotal: 5550.78, criteria: "Access culvert; switch to 396 if fixing an AOP barrier.", om: "Clear debris; check outlet scour." }, 
    "578_4": { practice: "578", scenarioNum: "30", name: "Bridge", unit: "sq ft", unitRate: 92.12, typicalUnits: 252, typicalTotal: 23213.87, criteria: "Access bridge (deck area); switch to 396 if AOP-driven.", om: "Inspect abutments and approaches (342/561)." 
    },
    
     // CPS 614 — Watering Facility
    "614_1": { practice: "614", scenarioNum: "2", name: "Portable Tank", unit: "gal", unitRate: 2.11, typicalUnits: 300, typicalTotal: 633.92, criteria: "Mobile trough for rotational grazing (CED-AE & ESD-WBio).", om: "Add wildlife escape ramp (649); move before bare ground forms." },
    "614_2": { practice: "614", scenarioNum: "68", name: "Water Ramp, Rock on Geotextile", unit: "sq ft", unitRate: 2.51, typicalUnits: 640, typicalTotal: 1608.69, criteria: "Use only when off-stream water is infeasible.", om: "Exclude adjacent banks (382/472)." },
    "614_3": { practice: "614", scenarioNum: "69", name: "Water Ramp, Rock in Geocell on Geotextile", unit: "sq ft", unitRate: 5.06, typicalUnits: 640, typicalTotal: 3238.06, criteria: "High-traffic or steeper bank access ramp.", om: "Inspect geocell fill after floods." },
    "614_4": { practice: "614", scenarioNum: "124", name: "Tire Trough", unit: "gal", unitRate: 3.35, typicalUnits: 981, typicalTotal: 3284.14, criteria: "Heavy-duty permanent trough.", om: "Install escape ramp (649); maintain float valve." },
    "614_5": { practice: "614", scenarioNum: "125", name: "Water Storage Tank, Base Cost", unit: "each", unitRate: 2013.99, typicalUnits: 1, typicalTotal: 2013.99, pairedWith: "614_6", criteria: "Reserve storage base; pair with 614_6.", om: "Inspect tank, valves, and overflow." },
    "614_6": { practice: "614", scenarioNum: "126", name: "Water Storage Tank, Implementation Cost", unit: "gal", unitRate: 1.82, typicalUnits: 1, typicalTotal: 1.82, pairedWith: "614_5", criteria: "Reserve storage volume; pair with 614_5.", om: "Drain/winterize as needed." },
    "614_7": { practice: "614", scenarioNum: "127", name: "Permanent, Small, Base Cost", unit: "each", unitRate: 893.98, typicalUnits: 1, typicalTotal: 893.98, pairedWith: "614_8", criteria: "Permanent trough <= 750 gal; pair with 614_8.", om: "Install escape ramp (649); pair 561 pad." },
    "614_8": { practice: "614", scenarioNum: "128", name: "Permanent, Small, Implementation Cost", unit: "gal", unitRate: 2.83, typicalUnits: 1, typicalTotal: 2.83, pairedWith: "614_7", criteria: "Volume <= 750 gal; pair with 614_7.", om: "Check float valve and overflow." },
    "614_9": { practice: "614", scenarioNum: "129", name: "Frost Free Tank", unit: "each", unitRate: 2453.45, typicalUnits: 1, typicalTotal: 2453.45, criteria: "Year-round cold-climate watering.", om: "Check thermal well/balls; add escape ramp (649)." },
    "614_10": { practice: "614", scenarioNum: "130", name: "Insulated Tank with Cover", unit: "gal", unitRate: 6.77, typicalUnits: 1200, typicalTotal: 8124.56, criteria: "Freeze/evaporation-resistant trough.", om: "Maintain lid/balls and escape ramp (649)." },
    "614_11": { practice: "614", scenarioNum: "131", name: "Permanent, Large, Base Cost", unit: "each", unitRate: 3132.97, typicalUnits: 1, typicalTotal: 3132.97, pairedWith: "614_12", criteria: "Permanent trough > 750 gal; pair with 614_12.", om: "Install escape ramp (649); pair 561 pad." },
    "614_12": { practice: "614", scenarioNum: "132", name: "Permanent, Large, Implementation Cost", unit: "gal", unitRate: 1.18, typicalUnits: 1, typicalTotal: 1.18, pairedWith: "614_11", criteria: "Volume > 750 gal; pair with 614_11.", om: "Check float valve and overflow." 
   },
      // =========================================================================
    // PHASE 1 SUPPORTING PRACTICES (14 Core Biology Companions — FY26)
    // =========================================================================

    // CPS 314 — Brush Management
    "314_1": { practice: "314", scenarioNum: "1", name: "Chemical Control, Aerial or Ground Application", unit: "ac", unitRate: 51.31, typicalUnits: 40, typicalTotal: 2052.40, criteria: "Broadcast chemical control of woody brush encroachment.", om: "Monitor resprouts; follow herbicide label buffers near water/pollinators." },
    "314_2": { practice: "314", scenarioNum: "2", name: "Chemical Control, Individual Plant Treatment", unit: "ac", unitRate: 138.28, typicalUnits: 20, typicalTotal: 2765.60, criteria: "Targeted basal/foliar/cut-stump treatment preserving desirable native forbs/shrubs.", om: "Spot-treat resprouts; protect non-target native perennials." },
    "314_3": { practice: "314", scenarioNum: "3", name: "Mechanical Control, Light Infestation", unit: "ac", unitRate: 88.45, typicalUnits: 20, typicalTotal: 1769.00, criteria: "Mowing, clipping, or light mechanical brush removal (< 25% canopy).", om: "Time outside primary bird nesting season; treat resprouts." },
    "314_4": { practice: "314", scenarioNum: "4", name: "Mechanical Control, Medium Infestation", unit: "ac", unitRate: 265.10, typicalUnits: 20, typicalTotal: 5302.00, criteria: "Heavy rotary cutting/mulching of moderate woody canopy (25-50%).", om: "Manage slash (384) and follow with prescribed fire (338) or spot spray." },
    "314_5": { practice: "314", scenarioNum: "5", name: "Mechanical Control, Heavy Infestation", unit: "ac", unitRate: 584.20, typicalUnits: 20, typicalTotal: 11684.00, criteria: "Forestry mulching/shearing of dense woody encroachment (> 50% canopy).", om: "Revegetate bare soil (420/342) and suppress woody regrowth." },
    "314_6": { practice: "314", scenarioNum: "6", name: "Manual Control, Hand Tools", unit: "ac", unitRate: 312.75, typicalUnits: 5, typicalTotal: 1563.75, criteria: "Hand cutting/girdling in sensitive wetlands, steep slopes, or rare communities.", om: "Follow with cut-stump treatment or prescribed fire as needed." },

    // CPS 315 — Herbaceous Weed Treatment
    "315_1": { practice: "315", scenarioNum: "3", name: "Mechanical and Chemical Control, Dual Treatments", unit: "ac", unitRate: 81.46, typicalUnits: 20, typicalTotal: 1629.19, criteria: "Combined mowing/tillage + herbicide pass for site prep or aggressive weeds.", om: "Time treatments to deplete seedbank before native seeding." },
    "315_2": { practice: "315", scenarioNum: "20", name: "Chemical Control, Spot or Hand Application", unit: "ac", unitRate: 247.81, typicalUnits: 20, typicalTotal: 4956.28, criteria: "Targeted spot spraying around establishing native forbs, seedlings, or caged stems.", om: "Avoid broadcast drift onto desirable native broadleafs." },
    "315_3": { practice: "315", scenarioNum: "56", name: "Biological Control, High Density", unit: "ac", unitRate: 1611.28, typicalUnits: 10, typicalTotal: 16112.76, criteria: "High-density targeted livestock grazing for herbaceous weed suppression.", om: "Remove livestock once target weed utilization is met to protect natives." },
    "315_4": { practice: "315", scenarioNum: "57", name: "Biological Control, Low Density", unit: "ac", unitRate: 805.64, typicalUnits: 10, typicalTotal: 8056.38, criteria: "Low-density targeted livestock grazing for herbaceous weed suppression.", om: "Monitor utilization and protect sensitive riparian/nesting areas." },
    "315_5": { practice: "315", scenarioNum: "79", name: "Mechanical Control, Less Than or Equal to One Acre", unit: "ac", unitRate: 337.14, typicalUnits: 1, typicalTotal: 337.14, criteria: "Small-patch (<= 1 ac) mowing/weedeating of herbaceous invasives.", om: "Mow prior to seed set; clean equipment between sites." },
    "315_6": { practice: "315", scenarioNum: "80", name: "Biological Control, Insects", unit: "ac", unitRate: 200.64, typicalUnits: 5, typicalTotal: 1003.18, criteria: "Release/redistribution of approved weed-feeding biocontrol insects.", om: "Avoid insecticide or broad-spectrum mowing in release nursery." },
    "315_7": { practice: "315", scenarioNum: "119", name: "Chemical Control, Aerial or Ground Application", unit: "ac", unitRate: 92.59, typicalUnits: 20, typicalTotal: 1851.71, criteria: "Broadcast herbicide suppression of invasive herbaceous species.", om: "Respect aquatic/pollinator label buffers; rotate modes of action." },
    "315_8": { practice: "315", scenarioNum: "120", name: "Mechanical Control", unit: "ac", unitRate: 80.00, typicalUnits: 20, typicalTotal: 1600.02, criteria: "Field-scale mowing/clipping (> 1 ac) to prevent invasive seed production.", om: "Schedule outside primary ground-nesting bird window." },
    "315_9": { practice: "315", scenarioNum: "121", name: "Manual Control, Hand Application", unit: "ac", unitRate: 54.02, typicalUnits: 20, typicalTotal: 1080.48, criteria: "Hand pulling/grubbing of scattered herbaceous invasives.", om: "Bag and dispose of seedheads off-site." },
    "315_10": { practice: "315", scenarioNum: "122", name: "Specialized Chemical Control for Resistant Plant Species", unit: "ac", unitRate: 138.71, typicalUnits: 20, typicalTotal: 2774.25, criteria: "Pre-emergent/specialized chemistry for herbicide-resistant species or invasive annual grasses.", om: "Follow multi-year resistance management plan." },

    // CPS 327 — Conservation Cover
    "327_1": { practice: "327", scenarioNum: "1", name: "Introduced Species", unit: "ac", unitRate: 185.40, typicalUnits: 20, typicalTotal: 3708.00, criteria: "Permanent introduced grass/legume cover for erosion/buffer margins (not high-fidelity native habitat).", om: "Maintain dense sod; mow outside nesting season." },
    "327_2": { practice: "327", scenarioNum: "2", name: "Native Species", unit: "ac", unitRate: 342.15, typicalUnits: 20, typicalTotal: 6843.00, criteria: "Native grass/forb cover for upland buffer margins and soil/water protection.", om: "Control weeds during establishment; apply periodic disturbance." },
    "327_3": { practice: "327", scenarioNum: "3", name: "Pollinator Species", unit: "ac", unitRate: 568.90, typicalUnits: 5, typicalTotal: 2844.50, criteria: "Multi-season blooming forb/grass mix for ag field margins and buffers.", om: "Avoid broadcast herbicides/insecticides; disturb 1/3 per year." },
    "327_4": { practice: "327", scenarioNum: "4", name: "Monarch Species, Foregone Income", unit: "ac", unitRate: 712.50, typicalUnits: 5, typicalTotal: 3562.50, criteria: "Milkweed and nectar-rich native mix on cropland margins.", om: "Preserve milkweed stems through late summer; manage invasives." },

    // CPS 338 — Prescribed Burning
    "338_1": { practice: "338", scenarioNum: "1", name: "Herbaceous Fuel, Flat to Moderate Slope", unit: "ac", unitRate: 42.18, typicalUnits: 80, typicalTotal: 3374.40, criteria: "Grassland/wet-meadow/savanna understory burn on < 15% slopes (pair 394 Firebreak).", om: "Follow approved Burn Plan; rotate burn units for wildlife refugia." },
    "338_2": { practice: "338", scenarioNum: "2", name: "Volatile / Brush Fuel or Steep Terrain", unit: "ac", unitRate: 96.45, typicalUnits: 40, typicalTotal: 3858.00, criteria: "Heavy woody/brush fuel load or steep/complex terrain.", om: "Patrol firelines post-burn; monitor for invasive flush." },
    "338_3": { practice: "338", scenarioNum: "3", name: "Forest Understory Burn", unit: "ac", unitRate: 78.90, typicalUnits: 60, typicalTotal: 4734.00, criteria: "Low-intensity surface burn in woodland/savanna to restore herbaceous groundlayer.", om: "Protect fire-sensitive leave trees; monitor regeneration." },

    // CPS 340 — Cover Crop
    "340_1": { practice: "340", scenarioNum: "1", name: "Basic Cover Crop", unit: "ac", unitRate: 62.40, typicalUnits: 40, typicalTotal: 2496.00, criteria: "Single-species seasonal cover ahead of native habitat/buffer seeding.", om: "Terminate prior to native seeding without leaving persistent residue." },
    "340_2": { practice: "340", scenarioNum: "2", name: "Multi-Species Cover Crop", unit: "ac", unitRate: 84.15, typicalUnits: 40, typicalTotal: 3366.00, criteria: "Diverse cover crop mix for weed suppression and soil conditioning before native planting.", om: "Terminate before seed set; avoid residual herbicides incompatible with native seed." },

    // CPS 342 — Critical Area Planting
    "342_1": { practice: "342", scenarioNum: "1", name: "Normal Tillage, Native or Introduced", unit: "ac", unitRate: 512.80, typicalUnits: 2, typicalTotal: 1025.60, criteria: "Stabilize disturbed embankments, dams, crossings, or spoil areas.", om: "Inspect for rills after storms; reseed bare spots promptly." },
    "342_2": { practice: "342", scenarioNum: "2", name: "Heavy Grading, Steep Slope, or Mulch/Hydroseed", unit: "ac", unitRate: 1845.60, typicalUnits: 1, typicalTotal: 1845.60, criteria: "Steep banks, streambank approaches, or highly erodible earthwork (pair 484 Mulching).", om: "Maintain erosion blankets/mulch until 80% ground cover establishes." },

    // CPS 382 — Fence
    "382_1": { practice: "382", scenarioNum: "1", name: "Barbed or Smooth Wire, 4-Strand", unit: "ft", unitRate: 3.48, typicalUnits: 2640, typicalTotal: 9187.20, criteria: "Standard livestock exclusion fence around riparian buffers, wetlands, or plantings.", om: "Inspect wire tension, posts, and floodgates seasonally." },
    "382_2": { practice: "382", scenarioNum: "2", name: "High-Tensile Electric, 1 to 3 Strand", unit: "ft", unitRate: 2.35, typicalUnits: 2640, typicalTotal: 6204.00, criteria: "Interior rotational grazing or temporary wildlife-friendly exclusion fence.", om: "Maintain energizer voltage and clear vegetation under bottom wire." },
    "382_3": { practice: "382", scenarioNum: "3", name: "Woven Wire", unit: "ft", unitRate: 4.82, typicalUnits: 2640, typicalTotal: 12724.80, criteria: "Sheep, goat, or multi-species exclusion fence.", om: "Check bottom wire clearance and brace assemblies." },
"382_4": { practice: "382", scenarioNum: "4", name: "Wildlife-Friendly Fence (Smooth Top/Bottom Wire)", unit: "ft", unitRate: 3.95, typicalUnits: 2640, typicalTotal: 10428.00, criteria: "Big-game/sage-grouse safe fence (<= 40-42 in. top wire, >= 16-18 in. smooth bottom wire).", om: "Maintain wire spacing and visibility markers where required." },
"382_12": { practice: "382", scenarioNum: "254", name: "Virtual Fence, Base Cost", unit: "each", unitRate: 4850.00, typicalUnits: 1, typicalTotal: 4850.00, pairedWith: "382_13", criteria: "Base station/software setup for virtual exclusion; must pair with 382_13.", om: "Maintain base tower power/connectivity and virtual boundary polygons." },
"382_13": { practice: "382", scenarioNum: "255", name: "Virtual Fence, Implementation Cost", unit: "each", unitRate: 92.50, typicalUnits: 100, typicalTotal: 9250.00, pairedWith: "382_12", criteria: "Per-animal GPS collar/subscription; must pair with 382_12.", om: "Monitor collar battery/fit; pair 528 (82) in Years 2-5." },
// CPS 386 — Field Border
"386_1": { practice: "386", scenarioNum: "1", name: "Field Border, Native Species", unit: "ac", unitRate: 398.40, typicalUnits: 5, typicalTotal: 1992.00, criteria: "Permanent native grass/forb perimeter strip around cropland fields.", om: "Avoid spray drift and headland compaction; manage weeds." },
"386_2": { practice: "386", scenarioNum: "2", name: "Field Border, Pollinator", unit: "ac", unitRate: 615.20, typicalUnits: 3, typicalTotal: 1845.60, criteria: "High-diversity forb border for beneficial insects and upland brood cover.", om: "Disturb 1/3 annually outside bloom/nesting period." },
// CPS 393 — Filter Strip
"393_1": { practice: "393", scenarioNum: "1", name: "Filter Strip, Native Species", unit: "ac", unitRate: 365.90, typicalUnits: 4, typicalTotal: 1463.60, criteria: "Upslope native grass strip trapping sheet-flow sediment/nutrients ahead of 390/391/657.", om: "Prevent concentrated flow rills; harvest/mow outside nesting season." },
"393_2": { practice: "393", scenarioNum: "2", name: "Filter Strip, Introduced Species", unit: "ac", unitRate: 215.40, typicalUnits: 4, typicalTotal: 861.60, criteria: "Dense introduced cool-season grass filter strip on cropland edges.", om: "Regrade sediment berms at upslope edge to maintain sheet flow." },
// CPS 472 — Access Control
"472_1": { practice: "472", scenarioNum: "49", name: "Boundary Signage and Markings", unit: "ft", unitRate: 0.19, typicalUnits: 3500, typicalTotal: 667.43, criteria: "Post habitat/wetland/buffer boundaries to prevent trespass or mowing.", om: "Replace faded or downed signs/posts." },
"472_2": { practice: "472", scenarioNum: "50", name: "Light Gate", unit: "each", unitRate: 879.65, typicalUnits: 1, typicalTotal: 879.65, criteria: "Standard access gate controlling vehicle/livestock entry.", om: "Inspect hinges, latches, and posts." },
"472_3": { practice: "472", scenarioNum: "92", name: "Estuary Navigational Delineation", unit: "each", unitRate: 1019.12, typicalUnits: 1, typicalTotal: 1019.12, criteria: "Buoys/markers delineating bivalve aquaculture (400) or restored reef zones.", om: "Inspect moorings and markings after storms." },
"472_4": { practice: "472", scenarioNum: "113", name: "Heavy Duty Gate", unit: "each", unitRate: 3050.66, typicalUnits: 1, typicalTotal: 3050.66, criteria: "Heavy-duty gate for high-traffic livestock lanes or flood-prone crossings.", om: "Check structural hinges and anchor posts." },
"472_5": { practice: "472", scenarioNum: "134", name: "Windrowed Seedling Protection", unit: "ft", unitRate: 2.17, typicalUnits: 1980, typicalTotal: 4303.61, criteria: "Woody debris/slash windrow barrier protecting 391/612 plantings from browse.", om: "Maintain barrier continuity until trees exceed browse height." },
// CPS 484 — Mulching
"484_1": { practice: "484", scenarioNum: "292", name: "Synthetic, Garden or Tree", unit: "1,000 sq ft", unitRate: 199.85, typicalUnits: 8, typicalTotal: 1598.83, criteria: "Weed-barrier fabric/mulch along newly planted 391/422 tree and shrub rows.", om: "Secure edges; remove synthetic material before stem constriction." },
"484_2": { practice: "484", scenarioNum: "313", name: "Natural, Field", unit: "ac", unitRate: 702.41, typicalUnits: 10, typicalTotal: 7024.14, criteria: "Straw/hay/wood-chip mulch across seeded areas.", om: "Use weed-free mulch; anchor on windy sites." },
"484_3": { practice: "484", scenarioNum: "355", name: "Natural, Disturbed Site", unit: "ac", unitRate: 4779.07, typicalUnits: 1, typicalTotal: 4779.07, criteria: "Heavy natural mulch/hydromulch on severely disturbed construction sites.", om: "Inspect after rainfall until vegetation stabilizes soil." },
"484_4": { practice: "484", scenarioNum: "376", name: "Erosion Control Blanket", unit: "sq ft", unitRate: 0.33, typicalUnits: 5000, typicalTotal: 1647.66, criteria: "Rolled erosion blanket on steep banks/channels (use biodegradable wildlife-safe mesh near water).", om: "Check staple anchoring; avoid plastic netting where snakes/amphibians occur." },
// CPS 490 — Tree/Shrub Site Preparation
"490_1": { practice: "490", scenarioNum: "59", name: "Small Acre, Site Preparation", unit: "ac", unitRate: 1247.72, typicalUnits: 0.5, typicalTotal: 623.86, criteria: "Site preparation for woody plantings <= 1 acre (391/422/612).", om: "Plant promptly after site prep to prevent weed reinvasion." },
"490_2": { practice: "490", scenarioNum: "79", name: "Chemical Application", unit: "ac", unitRate: 165.66, typicalUnits: 40, typicalTotal: 6626.31, criteria: "Pre-plant herbicide site preparation on open ground.", om: "Observe plant-back intervals before seedling installation." },
"490_3": { practice: "490", scenarioNum: "80", name: "Manual Site Preparation", unit: "ac", unitRate: 325.33, typicalUnits: 10, typicalTotal: 3253.32, criteria: "Hand scalping/clearing on steep, wet, or sensitive sites.", om: "Maintain scalp radius through first growing season." },
"490_4": { practice: "490", scenarioNum: "88", name: "Mechanical, Light", unit: "ac", unitRate: 143.02, typicalUnits: 40, typicalTotal: 5720.85, criteria: "Light disking, scalping, or ripping ahead of woody planting.", om: "Follow contour on sloping ground." },
"490_5": { practice: "490", scenarioNum: "82", name: "Mechanical, Light and Chemical Application", unit: "ac", unitRate: 271.50, typicalUnits: 40, typicalTotal: 10860.17, criteria: "Combined light mechanical tillage + pre-plant herbicide.", om: "Control perennial grass competition during year 1." },
"490_6": { practice: "490", scenarioNum: "83", name: "Mechanical, Moderate", unit: "ac", unitRate: 235.64, typicalUnits: 40, typicalTotal: 9425.69, criteria: "Moderate mechanical clearing/bedding on brushy or compacted sites.", om: "Avoid soil compaction on wet riparian soils." },
"490_7": { practice: "490", scenarioNum: "84", name: "Mechanical, Moderate with Chemical Application", unit: "ac", unitRate: 367.81, typicalUnits: 40, typicalTotal: 14712.45, criteria: "Moderate mechanical clearing + herbicide for heavy sod/brush.", om: "Spot-treat resprouts after planting." },
"490_8": { practice: "490", scenarioNum: "86", name: "Mechanical, Heavy", unit: "ac", unitRate: 522.28, typicalUnits: 40, typicalTotal: 20891.07, criteria: "Heavy shearing/root-raking on dense woody/cutover sites.", om: "Stabilize disturbed soil before planting." },
"490_9": { practice: "490", scenarioNum: "81", name: "Mechanical, Heavy with Chemical Application", unit: "ac", unitRate: 667.91, typicalUnits: 40, typicalTotal: 26716.59, criteria: "Heavy mechanical clearing + chemical control on dense competing woody vegetation.", om: "Monitor resprouts and seedling survival." },
// CPS 528 — Prescribed Grazing
"528_1": { practice: "528", scenarioNum: "4", name: "Pasture, Standard", unit: "ac", unitRate: 77.40, typicalUnits: 40, typicalTotal: 3095.94, criteria: "Rotational pasture grazing maintaining residual cover and riparian rest.", om: "Maintain minimum stubble heights; adjust stocking to forage growth." },
"528_2": { practice: "528", scenarioNum: "5", name: "Pasture, Intensive", unit: "ac", unitRate: 180.60, typicalUnits: 40, typicalTotal: 7223.96, criteria: "High-frequency paddock rotation with extended recovery periods.", om: "Keep grazing records and monitor residual cover." },
"528_3": { practice: "528", scenarioNum: "49", name: "Grazing Management, Five Acres or Less", unit: "ac", unitRate: 299.86, typicalUnits: 5, typicalTotal: 1499.28, criteria: "Small-acreage rotational grazing plan (<= 5 ac).", om: "Prevent overgrazing and bare soil around waterers." },
"528_4": { practice: "528", scenarioNum: "89", name: "Range, Standard", unit: "ac", unitRate: 10.87, typicalUnits: 500, typicalTotal: 5434.44, criteria: "Rangeland grazing rotation supporting native plant vigor and wildlife cover.", om: "Monitor key forage species and riparian greenline." },
"528_5": { practice: "528", scenarioNum: "90", name: "Range, Intensive", unit: "ac", unitRate: 25.98, typicalUnits: 500, typicalTotal: 12989.36, criteria: "Intensive rangeland grazing tailored to targeted wildlife habitat structure.", om: "Adjust timing/intensity for nesting and brood-rearing cover." },
"528_6": { practice: "528", scenarioNum: "91", name: "Livestock Deferment, Standard", unit: "ac", unitRate: 19.91, typicalUnits: 80, typicalTotal: 1593.17, criteria: "Full grazing rest (up to 12 mos) for seeding establishment, burn prep, or nesting cover.", om: "Verify zero livestock entry during deferment window." },
"528_7": { practice: "528", scenarioNum: "7", name: "Livestock Deferment, High Production", unit: "ac", unitRate: 47.80, typicalUnits: 40, typicalTotal: 1911.90, criteria: "Full grazing rest on high-production pasture/forage land.", om: "Verify zero livestock entry during deferment window." },
"528_8": { practice: "528", scenarioNum: "82", name: "Virtual Fence Adaptive Management, Years Two Through Five", unit: "each", unitRate: 81.51, typicalUnits: 100, typicalTotal: 8150.54, criteria: "Ongoing virtual-fence grazing management after initial 382 (254+255) installation.", om: "Maintain collars and adjust virtual polygons seasonally." },
// CPS 612 — Tree and Shrub Establishment
"612_1": { practice: "612", scenarioNum: "1", name: "Direct Seeding", unit: "ac", unitRate: 1840.08, typicalUnits: 5, typicalTotal: 9200.38, criteria: "Direct acorn/nut/woody seed planting for oak savanna, flatwoods, or bottomland restoration.", om: "Control competing weeds 3-5 years; protect from browse." },
"612_2": { practice: "612", scenarioNum: "106", name: "Large Containers with Protection", unit: "each", unitRate: 33.44, typicalUnits: 250, typicalTotal: 8359.34, criteria: "Large container trees/shrubs with shelters/guards for rapid structure.", om: "Maintain tree guards; remove before stem girdling." },
"612_3": { practice: "612", scenarioNum: "107", name: "Medium Containers with Protection", unit: "each", unitRate: 17.54, typicalUnits: 1940, typicalTotal: 34034.82, criteria: "Medium container woody stock with protective shelters.", om: "Maintain stakes/shelters and suppress competing weeds." },
"612_4": { practice: "612", scenarioNum: "108", name: "Protection of Natural Regeneration", unit: "ac", unitRate: 622.64, typicalUnits: 20, typicalTotal: 12452.79, criteria: "Protect existing native woody seedlings/sprouts from browse and competition.", om: "Exclude livestock; control invasive understory." },
"612_5": { practice: "612", scenarioNum: "109", name: "Small Seedlings without Protection", unit: "each", unitRate: 1.51, typicalUnits: 12000, typicalTotal: 18079.41, criteria: "Bareroot/plug seedlings where browse pressure is low.", om: "Control weeds during establishment; replant if survival drops below target." },
"612_6": { practice: "612", scenarioNum: "110", name: "Small Seedlings with Protection", unit: "each", unitRate: 8.09, typicalUnits: 3872, typicalTotal: 31336.41, criteria: "Bareroot/plug seedlings with tree shelters/guards under moderate-high browse.", om: "Inspect shelters annually; remove once stems outgrow browse." },  
     // =========================================================================
    // PHASE 2 SUPPORTING PRACTICES (14 Water, Wetland & Stream Works — FY26)
    // =========================================================================

    // CPS 356 — Dike and Levee
    "356_1": { practice: "356", scenarioNum: "57", name: "Dike and Levee, Material Haul, Less Than or Equal to One Mile", unit: "cu yd", unitRate: 10.54, typicalUnits: 2500, typicalTotal: 26350.00, criteria: "Embankment fill hauled <= 1.0 mile for wetland impoundments or flood containment.", om: "Maintain vegetative cover (342); inspect for burrowing animals and settlement." },
    "356_2": { practice: "356", scenarioNum: "58", name: "Dike and Levee, Material Haul, Greater Than One Mile", unit: "cu yd", unitRate: 12.85, typicalUnits: 2500, typicalTotal: 32125.00, criteria: "Embankment fill hauled > 1.0 mile when on-site borrow is unavailable.", om: "Maintain embankment slope stability; mow outside bird nesting season." },
    "356_3": { practice: "356", scenarioNum: "59", name: "Dike and Levee, On-Site Material", unit: "cu yd", unitRate: 5.42, typicalUnits: 2500, typicalTotal: 13550.00, criteria: "Low-head wetland dike/berm built from adjacent borrow (pair 587 + 342).", om: "Inspect freeboard, wave erosion, and spillway clearance after high water." },

    // CPS 362 — Diversion
    "362_1": { practice: "362", scenarioNum: "1", name: "Diversion, Base Cost", unit: "each", unitRate: 1420.00, typicalUnits: 1, typicalTotal: 1420.00, pairedWith: "362_2", criteria: "Mobilization and layout base for diversion channel/ridge; pair with 362_2.", om: "Maintain vegetated channel cross-section (342) and stable outlet." },
    "362_2": { practice: "362", scenarioNum: "2", name: "Diversion, Implementation Cost", unit: "cu yd", unitRate: 4.15, typicalUnits: 800, typicalTotal: 3320.00, pairedWith: "362_1", criteria: "Earthwork volume to intercept/route runoff around wetlands, ponds, or raceways; pair with 362_1.", om: "Remove sediment accumulations; inspect outlet after runoff events." },

    // CPS 378 — Pond
    "378_1": { practice: "378", scenarioNum: "1", name: "Embankment Pond with Pipe", unit: "cu yd", unitRate: 4.88, typicalUnits: 3200, typicalTotal: 15616.00, criteria: "General livestock/wildlife embankment pond with principal spillway pipe (pair 342 + 382).", om: "Keep spillway trash rack clear; inspect embankment for seepage or woody roots." },
    "378_2": { practice: "378", scenarioNum: "2", name: "Excavated Pond", unit: "cu yd", unitRate: 4.12, typicalUnits: 2400, typicalTotal: 9888.00, criteria: "Dugout water-table or runoff pond on flat terrain (non-aquaculture; use 397 for commercial aquaculture).", om: "Stabilize spoil piles (342); exclude livestock where water quality is protected (614)." },

    // CPS 410 — Grade Stabilization Structure
    "410_1": { practice: "410", scenarioNum: "1", name: "Rock Chute / Riprap Drop Structure", unit: "ton", unitRate: 94.50, typicalUnits: 120, typicalTotal: 11340.00, criteria: "Armored rock chute halting active gully headcut (verify AOP if on fish-bearing stream; see 396).", om: "Inspect rock apron and flanking banks after bankfull storms." },
    "410_2": { practice: "410", scenarioNum: "2", name: "Pipe Drop Structure, Embankment", unit: "cu yd", unitRate: 18.60, typicalUnits: 650, typicalTotal: 12090.00, criteria: "Earth embankment + drop inlet pipe controlling channel/wetland outlet grade.", om: "Clear inlet debris; check anti-seep collar and outlet plunge pool." },
    "410_3": { practice: "410", scenarioNum: "3", name: "Sheet Pile / Concrete Weir Drop", unit: "sq ft", unitRate: 68.40, typicalUnits: 240, typicalTotal: 16416.00, criteria: "Vertical weir/sheet-pile grade control in incised channels or wetland outlets.", om: "Monitor downstream scour apron and abutment tie-ins." },

    // CPS 430 — Irrigation Pipeline
    "430_1": { practice: "430", scenarioNum: "1", name: "Irrigation Pipeline, Polyvinyl Chloride (PVC), Base Cost", unit: "each", unitRate: 1890.00, typicalUnits: 1, typicalTotal: 1890.00, pairedWith: "430_2", criteria: "Base mobilization/valving for buried PVC supply line (422 microirrigation or 398 supply); pair with 430_2.", om: "Flush lines seasonally; winterize risers and air-relief valves." },
    "430_2": { practice: "430", scenarioNum: "2", name: "Irrigation Pipeline, Polyvinyl Chloride (PVC), Implementation Cost", unit: "lb", unitRate: 3.85, typicalUnits: 1200, typicalTotal: 4620.00, pairedWith: "430_1", criteria: "Pipe weight for buried PVC irrigation/supply line; pair with 430_1.", om: "Inspect pressure-relief valves and trench settlement." },
    "430_3": { practice: "430", scenarioNum: "3", name: "Irrigation Pipeline, High-Density Polyethylene (HDPE), Base Cost", unit: "each", unitRate: 1650.00, typicalUnits: 1, typicalTotal: 1650.00, pairedWith: "430_4", criteria: "Base mobilization/fittings for HDPE pipeline; pair with 430_4.", om: "Inspect fused joints, valves, and frost drains." },
    "430_4": { practice: "430", scenarioNum: "4", name: "Irrigation Pipeline, High-Density Polyethylene (HDPE), Implementation Cost", unit: "lb", unitRate: 4.95, typicalUnits: 1000, typicalTotal: 4950.00, pairedWith: "430_3", criteria: "Pipe weight for HDPE pipeline; pair with 430_3.", om: "Drain exposed headers before freezing weather." },

    // CPS 516 — Livestock Pipeline
    "516_1": { practice: "516", scenarioNum: "165", name: "High-Density Polyethylene, Base Cost", unit: "each", unitRate: 1486.72, typicalUnits: 1, typicalTotal: 1486.72, pairedWith: "516_2", criteria: "Base mobilization/fittings for buried HDPE livestock/wildlife water line feeding 614; pair with 516_2.", om: "Inspect isolation valves, air vents, and frost-free hydrants." },
    "516_2": { practice: "516", scenarioNum: "164", name: "High-Density Polyethylene, Implementation Cost", unit: "lb", unitRate: 6.57, typicalUnits: 600, typicalTotal: 3942.00, pairedWith: "516_1", criteria: "Pipe weight for buried HDPE livestock pipeline; pair with 516_1.", om: "Check trench cover depth and pressure regulation." },
    "516_3": { practice: "516", scenarioNum: "167", name: "Polyvinyl Chloride, Base Cost", unit: "each", unitRate: 2184.97, typicalUnits: 1, typicalTotal: 2184.97, pairedWith: "516_4", criteria: "Base mobilization/fittings for buried PVC livestock pipeline feeding 614; pair with 516_4.", om: "Maintain thrust blocks, valves, and drain points." },
    "516_4": { practice: "516", scenarioNum: "168", name: "Polyvinyl Chloride, Implementation Cost", unit: "lb", unitRate: 4.87, typicalUnits: 800, typicalTotal: 3896.00, pairedWith: "516_3", criteria: "Pipe weight for buried PVC livestock pipeline; pair with 516_3.", om: "Protect risers from livestock impact." },
    "516_5": { practice: "516", scenarioNum: "169", name: "Surface Plastic, Base Cost", unit: "each", unitRate: 1233.08, typicalUnits: 1, typicalTotal: 1233.08, pairedWith: "516_6", criteria: "Base setup for seasonal/above-ground grazing pipeline feeding portable 614 tanks; pair with 516_6.", om: "Drain and roll/protect surface line before freezing temperatures." },
    "516_6": { practice: "516", scenarioNum: "170", name: "Surface Plastic, Implementation Cost", unit: "lb", unitRate: 3.77, typicalUnits: 400, typicalTotal: 1508.00, pairedWith: "516_5", criteria: "Pipe weight for above-ground UV-stabilized plastic pipeline; pair with 516_5.", om: "Check quick-couplers and UV wear along paddock lanes." },
    "516_7": { practice: "516", scenarioNum: "163", name: "Rock Trenched Pipeline", unit: "ft", unitRate: 31.66, typicalUnits: 500, typicalTotal: 15827.70, criteria: "Trenching/bedding through shallow bedrock where standard trenching fails.", om: "Verify bedding cover and frost protection." },
    "516_8": { practice: "516", scenarioNum: "143", name: "Public Water Connection", unit: "each", unitRate: 7103.21, typicalUnits: 1, typicalTotal: 7103.21, criteria: "Rural water meter pit and backflow preventer supplying off-stream 614 troughs.", om: "Test backflow preventer annually; insulate meter pit." },

    // CPS 520 — Pond Sealing or Lining, Compacted Soil Treatment
    "520_1": { practice: "520", scenarioNum: "48", name: "Soil Liner, On-Site Material", unit: "cu yd", unitRate: 5.32, typicalUnits: 5322, typicalTotal: 28297.53, criteria: "Compacted clay liner using suitable on-site borrow (397/658).", om: "Maintain minimum water depth to prevent clay desiccation cracking." },
    "520_2": { practice: "520", scenarioNum: "47", name: "Soil Liner, Material Haul, Less Than One Mile", unit: "cu yd", unitRate: 10.54, typicalUnits: 5322, typicalTotal: 56100.83, criteria: "Compacted clay liner hauled <= 1.0 mile.", om: "Prevent livestock hoof damage or deep-rooted trees on clay blanket." },
    "520_3": { practice: "520", scenarioNum: "46", name: "Soil Liner, Material Haul, Greater Than One Mile", unit: "cu yd", unitRate: 11.70, typicalUnits: 5322, typicalTotal: 62246.80, criteria: "Compacted clay liner hauled > 1.0 mile.", om: "Maintain protective soil cover and water level." },
    "520_4": { practice: "520", scenarioNum: "43", name: "Bentonite Treatment", unit: "cu yd", unitRate: 90.74, typicalUnits: 3227, typicalTotal: 292805.20, criteria: "Sodium bentonite amendment + protective soil cover on permeable soils.", om: "Keep protective soil blanket intact; avoid deep tillage/dredging." },
    "520_5": { practice: "520", scenarioNum: "41", name: "Soil Dispersant", unit: "cu yd", unitRate: 6.66, typicalUnits: 3226, typicalTotal: 21480.41, criteria: "Chemical dispersant treatment on flocculated clay soils + soil cover.", om: "Maintain soil cover thickness and prevent drying cracks." },
    "521_1": { practice: "521", scenarioNum: "3", name: "Flexible Membrane without Liner Drainage or Venting", unit: "sq yd", unitRate: 23.81, typicalUnits: 2420, typicalTotal: 57615.26, criteria: "Synthetic geomembrane or GCL with cushion and 1 ft soil cover (397/658).", om: "Protect 12-in. soil cover from erosion, machinery, and animal burrowing." },
"521_2": { practice: "521", scenarioNum: "4", name: "Flexible Membrane with Liner Drainage or Venting", unit: "sq yd", unitRate: 36.82, typicalUnits: 2420, typicalTotal: 89103.90, criteria: "Geomembrane/GCL with sub-liner gas venting or groundwater relief drain.", om: "Keep vent risers and underdrain outlets unobstructed." },
// CPS 533 — Pumping Plant
"533_1": { practice: "533", scenarioNum: "130", name: "Pump, Photovoltaic, Base Cost", unit: "each", unitRate: 6353.73, typicalUnits: 1, typicalTotal: 6353.73, pairedWith: "533_2", criteria: "Solar pumping controller/structure base for off-grid 614 watering; pair with 533_2.", om: "Clean solar panels; inspect controller, float switch, and lightning arrestor." },
"533_2": { practice: "533", scenarioNum: "131", name: "Pump, Photovoltaic, Implementation Cost", unit: "kW", unitRate: 3396.07, typicalUnits: 1, typicalTotal: 3396.07, pairedWith: "533_1", criteria: "Solar array/pump capacity in kilowatts; pair with 533_1.", om: "Verify array tilt, wiring insulation, and storage tank reserve (614)." },
"533_3": { practice: "533", scenarioNum: "124", name: "Pump, Electric, Less Than 5 HP, Base Cost", unit: "each", unitRate: 2224.46, typicalUnits: 1, typicalTotal: 2224.46, pairedWith: "533_4", criteria: "Small electric pump (< 5 HP) base for 614 watering or 398 supply; pair with 533_4.", om: "Inspect pressure switch, check valve, and electrical enclosure." },
"533_4": { practice: "533", scenarioNum: "125", name: "Pump, Electric, Less Than 5 HP, Implementation Cost", unit: "HP", unitRate: 1576.95, typicalUnits: 2, typicalTotal: 3153.90, pairedWith: "533_3", criteria: "Motor horsepower (< 5 HP); pair with 533_3.", om: "Check motor amperage, seals, and freeze protection." },
"533_5": { practice: "533", scenarioNum: "126", name: "Pump, Electric, Greater Than or Equal to 5 HP, Base Cost", unit: "each", unitRate: 8505.67, typicalUnits: 1, typicalTotal: 8505.67, pairedWith: "533_6", criteria: "High-capacity electric pump (>= 5 HP) base for 646 wetland flooding or 397/398; pair with 533_6.", om: "Maintain intake screen, starter panel, and bearings." },
"533_6": { practice: "533", scenarioNum: "127", name: "Pump, Electric, Greater Than or Equal to 5 HP, Implementation Cost", unit: "HP", unitRate: 439.28, typicalUnits: 15, typicalTotal: 6589.20, pairedWith: "533_5", criteria: "Motor horsepower (>= 5 HP); pair with 533_5.", om: "Lubricate bearings and verify discharge check valve." },
"533_7": { practice: "533", scenarioNum: "119", name: "Water Ram Pump", unit: "each", unitRate: 2612.66, typicalUnits: 1, typicalTotal: 2612.66, criteria: "Gravity-powered hydraulic ram pump lifting spring/stream water to 614 troughs.", om: "Clean drive-pipe intake screen; inspect impulse and delivery valves." },
"533_8": { practice: "533", scenarioNum: "120", name: "Livestock Nose Pump", unit: "each", unitRate: 1717.28, typicalUnits: 1, typicalTotal: 1717.28, criteria: "Animal-activated diaphragm pump with 561 pad keeping cattle out of stream.", om: "Inspect diaphragm, suction foot valve, and 561 gravel pad." },
"533_9": { practice: "533", scenarioNum: "67", name: "Windmill-Powered Pump", unit: "ft", unitRate: 1502.51, typicalUnits: 10, typicalTotal: 15025.13, criteria: "Windmill tower/pump (measured by rotor diameter in ft) for remote 614 watering.", om: "Check gearbox oil, brake mechanism, and leathers annually." },
// CPS 561 — Heavy Use Area Protection
"561_1": { practice: "561", scenarioNum: "36", name: "Rock/Gravel, Geocell, Geotextile", unit: "sq ft", unitRate: 4.68, typicalUnits: 630, typicalTotal: 2951.08, criteria: "Geocell-confined aggregate pad around 614 troughs or 578 crossing approaches.", om: "Top-dress aggregate if geocells become exposed; maintain positive drainage." },
"561_2": { practice: "561", scenarioNum: "82", name: "Reinforced Concrete, Base Cost", unit: "each", unitRate: 1805.89, typicalUnits: 1, typicalTotal: 1805.89, pairedWith: "561_3", criteria: "Base mobilization/forming for reinforced concrete pad; pair with 561_3.", om: "Keep runoff directed away from surface water; repair joint spalling." },
"561_3": { practice: "561", scenarioNum: "83", name: "Reinforced Concrete, Implementation Cost", unit: "cu yd", unitRate: 798.77, typicalUnits: 8, typicalTotal: 6390.16, pairedWith: "561_2", criteria: "Concrete volume for heavy-traffic trough or crossing apron; pair with 561_2.", om: "Scrape manure accumulations regularly to prevent nutrient runoff." },
// CPS 580 — Streambank and Shoreline Protection
"580_1": { practice: "580", scenarioNum: "53", name: "Vegetative", unit: "ft", unitRate: 31.31, typicalUnits: 1000, typicalTotal: 31314.47, criteria: "Live stakes, willow fascines, and bank shaping on marginally eroding banks.", om: "Exclude livestock (382); irrigate/weed live stakes during first season." },
"580_2": { practice: "580", scenarioNum: "2", name: "Bioengineered", unit: "ft", unitRate: 71.91, typicalUnits: 1000, typicalTotal: 71907.28, criteria: "Toe wood, root wads, coir lifts, and live plantings on moderately eroding banks.", om: "Inspect toe anchoring and live plantings after bankfull flows." },
"580_3": { practice: "580", scenarioNum: "3", name: "Structural", unit: "ft", unitRate: 319.21, typicalUnits: 1000, typicalTotal: 319210.91, criteria: "Engineered riprap/stone toe protection on severely eroding high-energy banks.", om: "Inspect stone key-ins and flanking transitions after floods." },
// CPS 584 — Channel Bed Stabilization
"584_1": { practice: "584", scenarioNum: "56", name: "Bioengineering", unit: "sq ft", unitRate: 6.57, typicalUnits: 2500, typicalTotal: 16429.86, criteria: "Vegetative/bioengineered bed and riffle stabilization in low-energy channels.", om: "Protect from livestock trampling; inspect after high flows." },
"584_2": { practice: "584", scenarioNum: "57", name: "Rock Structures", unit: "cu yd", unitRate: 173.08, typicalUnits: 575, typicalTotal: 99519.19, criteria: "Rock cross-vanes/weirs arresting channel bed incision (verify AOP; see 396).", om: "Check crest elevation, throat scour, and bank tie-ins post-flood." },
"584_3": { practice: "584", scenarioNum: "58", name: "Wood Structures", unit: "each", unitRate: 5214.90, typicalUnits: 3, typicalTotal: 15644.71, criteria: "Log step-pools, log weirs, or large-wood grade structures.", om: "Inspect ballast/pinning and downstream plunge pools after floods." },
// CPS 587 — Structure for Water Control
"587_1": { practice: "587", scenarioNum: "380", name: "Commercial Inline Flashboard Riser", unit: "DIF", unitRate: 5.62, typicalUnits: 1000, typicalTotal: 5621.08, criteria: "Inline stoplog water-level control structure for 646/657/658/659 wetlands.", om: "Adjust stoplogs per seasonal wetland hydroperiod; keep screen clear." },
"587_2": { practice: "587", scenarioNum: "440", name: "Flashboard Riser, Metal", unit: "DIF", unitRate: 5.47, typicalUnits: 1800, typicalTotal: 9840.62, criteria: "Heavy-duty metal half-round or full-round riser for pond/wetland water control.", om: "Inspect boards, seals, and anti-seep collars; clear trash rack." },
"587_3": { practice: "587", scenarioNum: "441", name: "Gate, Flap, or Slide", unit: "ft", unitRate: 3013.37, typicalUnits: 4, typicalTotal: 12053.50, criteria: "Slide gate or backflow flap/tide gate regulating wetland/pond inflow-outflow.", om: "Lubricate gate stems; clear debris preventing full flap closure." },
"587_4": { practice: "587", scenarioNum: "456", name: "Inline Water Control Structure, Base Cost", unit: "each", unitRate: 2242.92, typicalUnits: 1, typicalTotal: 2242.92, pairedWith: "587_5", criteria: "Base box/riser for subsurface tile drainage water management; pair with 587_5.", om: "Manage stoplog elevation to hold water table in restored wetland/buffer." },
"587_5": { practice: "587", scenarioNum: "458", name: "Inline Water Control Structure, Implementation Cost", unit: "lb", unitRate: 5.23, typicalUnits: 450, typicalTotal: 2353.50, pairedWith: "587_4", criteria: "Pipe/riser material weight for inline tile water control; pair with 587_4.", om: "Inspect riser cap, gaskets, and downstream outlet." },
// CPS 606 — Subsurface Drain
"606_1": { practice: "606", scenarioNum: "8", name: "Secondary Main Retrofit", unit: "ft", unitRate: 9.72, typicalUnits: 3135, typicalTotal: 30474.87, criteria: "Reroute/retrofit existing tile main around 657/659 wetland to protect neighbor drainage (pair 587).", om: "Keep outlet animal guard clear; verify wetland hydrology is not drained." },
"606_2": { practice: "606", scenarioNum: "6", name: "Corrugated Plastic Pipe, Twin-Wall", unit: "lb", unitRate: 6.32, typicalUnits: 3200, typicalTotal: 20215.65, criteria: "Heavy-duty dual-wall non-perforated tile bypass/outlet pipe.", om: "Inspect outlet pipe, rodent guard, and riprap apron." },
"606_3": { practice: "606", scenarioNum: "7", name: "Enveloped Corrugated Plastic Pipe", unit: "lb", unitRate: 12.49, typicalUnits: 1000, typicalTotal: 12491.01, criteria: "Sock/envelope-wrapped drain pipe for fine-sand/silt soils (398 raceway subdrainage).", om: "Check outlet flow and prevent root intrusion near trees." },
"606_4": { practice: "606", scenarioNum: "9", name: "Corrugated Plastic Pipe, Single Wall, Base Cost", unit: "each", unitRate: 7112.77, typicalUnits: 1, typicalTotal: 7112.77, pairedWith: "606_5", criteria: "Base mobilization/outlet setup for single-wall pipe; pair with 606_5.", om: "Maintain outlet marker and animal guard." },
"606_5": { practice: "606", scenarioNum: "10", name: "Corrugated Plastic Pipe, Single Wall, Implementation Cost", unit: "lb", unitRate: 2.70, typicalUnits: 1500, typicalTotal: 4050.00, pairedWith: "606_4", criteria: "Pipe weight for single-wall tile bypass/collection; pair with 606_4.", om: "Keep outlet clear of sediment and woody roots." },
    // =========================================================================
    // PHASE 3 SUPPORTING PRACTICES (14 Agroforestry, Range, Specialty & Forest — FY26)
    // =========================================================================

    // CPS 311 — Alley Cropping
    "311_1": { practice: "311", scenarioNum: "1", name: "Single Row, Bareroot Seedlings", unit: "ac", unitRate: 485.60, typicalUnits: 20, typicalTotal: 9712.00, criteria: "Widely spaced woody tree/shrub rows intercropped with herbaceous alleys.", om: "Control competing weeds along tree rows; prune lower limbs for equipment clearance." },
    "311_2": { practice: "311", scenarioNum: "2", name: "Multi-Row or Container Stock with Protection", unit: "ac", unitRate: 1290.40, typicalUnits: 10, typicalTotal: 12904.00, criteria: "Containerized hardwood/nut/pollinator rows with tree shelters/guards.", om: "Maintain shelters/stakes; remove guards before stem girdling." },

    // CPS 380 — Windbreak/Shelterbelt Establishment
    "380_1": { practice: "380", scenarioNum: "1", name: "1-Row to 2-Row, Bareroot Seedlings", unit: "ft", unitRate: 1.42, typicalUnits: 1320, typicalTotal: 1874.40, criteria: "Narrow wind/spray-drift/snow-trapping tree-shrub belt (alternative to 422 hedgerow).", om: "Maintain weed-free strip (484/315); replace mortality > 20%." },
    "380_2": { practice: "380", scenarioNum: "2", name: "3 or More Rows, Bareroot or Container", unit: "ft", unitRate: 3.18, typicalUnits: 1320, typicalTotal: 4197.60, criteria: "Multi-row conifer/hardwood/shrub shelterbelt for farmstead, livestock, or wildlife cover.", om: "Exclude livestock (382); inspect fabric mulch and irrigation." },

    // CPS 384 — Woody Residue Treatment
    "384_1": { practice: "384", scenarioNum: "1", name: "Light Slash (< 5 Tons/Acre)", unit: "ac", unitRate: 145.20, typicalUnits: 20, typicalTotal: 2904.00, criteria: "Lop-and-scatter, chipping, or piling light woody slash after 314/666.", om: "Keep slash out of stream channels and firebreaks (394)." },
    "384_2": { practice: "384", scenarioNum: "2", name: "Moderate Slash (5 to 15 Tons/Acre)", unit: "ac", unitRate: 368.50, typicalUnits: 20, typicalTotal: 7370.00, criteria: "Piling/burning, chipping, or mastication of moderate woody residue.", om: "Monitor burn piles for invasive weed colonization (315)." },
    "384_3": { practice: "384", scenarioNum: "3", name: "Heavy Slash (> 15 Tons/Acre)", unit: "ac", unitRate: 742.80, typicalUnits: 20, typicalTotal: 14856.00, criteria: "Heavy mastication/piling of dense thinning or storm-salvage residue.", om: "Revegetate disturbed landings/skid trails (342)." },

    // CPS 394 — Firebreak
    "394_1": { practice: "394", scenarioNum: "1", name: "Constructed Mineral Soil Firebreak", unit: "ft", unitRate: 0.48, typicalUnits: 5280, typicalTotal: 2534.40, criteria: "Disked/bladed mineral soil containment line protecting 338 prescribed burns or habitat.", om: "Seed/stabilize sloped firebreaks after burn (342) to prevent gully erosion." },
    "394_2": { practice: "394", scenarioNum: "2", name: "Vegetated / Mowed Green Firebreak", unit: "ft", unitRate: 0.24, typicalUnits: 5280, typicalTotal: 1267.20, criteria: "Low-fuel mowed/green strip where mineral soil disturbance is unsuitable.", om: "Mow/wet-line immediately prior to ignition under approved Burn Plan." },

    // CPS 441 — Irrigation System, Microirrigation
    "441_1": { practice: "441", scenarioNum: "1", name: "Drip / Microirrigation, Base Cost", unit: "each", unitRate: 1640.00, typicalUnits: 1, typicalTotal: 1640.00, pairedWith: "441_2", criteria: "Filter, pressure regulator, and manifold base for establishing 422 hedgerows; pair with 441_2.", om: "Flush filters/emitters regularly; winterize manifold." },
    "441_2": { practice: "441", scenarioNum: "2", name: "Drip / Microirrigation, Implementation Cost", unit: "ac", unitRate: 1485.00, typicalUnits: 2, typicalTotal: 2970.00, pairedWith: "441_1", criteria: "Drip tubing/emitters along newly planted woody rows; pair with 441_1.", om: "Check emitter flow; remove/retrieve drip lines once shrubs establish." },

    // CPS 512 — Pasture and Hay Planting
    "512_1": { practice: "512", scenarioNum: "1", name: "Introduced Perennial Grass/Legume", unit: "ac", unitRate: 248.60, typicalUnits: 40, typicalTotal: 9944.00, criteria: "Forage/hayland renovation on pasture (use 420 for wildlife plantings, 550 for range).", om: "Defer grazing until sod establishes; maintain rotational rest (528)." },
    "512_2": { practice: "512", scenarioNum: "2", name: "Native Warm-Season Grass Forage", unit: "ac", unitRate: 364.20, typicalUnits: 40, typicalTotal: 14568.00, criteria: "Summer grazing/hay forage stand providing secondary wildlife nesting cover.", om: "Maintain >= 8-12 in. residual height; graze/hay outside primary nesting window." },

    // CPS 550 — Range Planting
    "550_1": { practice: "550", scenarioNum: "1", name: "Conversion from Dryland Cropland, Foregone Income", unit: "ac", unitRate: 542.04, typicalUnits: 80, typicalTotal: 43363.23, criteria: "Convert dryland cropland back to perennial rangeland plant community.", om: "Defer grazing through establishment (528); spot-treat invasives (315)." },
    "550_2": { practice: "550", scenarioNum: "2", name: "Native Species, Foregone Income", unit: "ac", unitRate: 285.91, typicalUnits: 80, typicalTotal: 22873.05, criteria: "Rangeland ecological seeding of native grasses/forbs/shrubs (use 420 for wildlife-driven seeding).", om: "Defer grazing 1-2 growing seasons until root systems anchor." },
    "550_3": { practice: "550", scenarioNum: "3", name: "Non-Native Species, Foregone Income", unit: "ac", unitRate: 165.03, typicalUnits: 80, typicalTotal: 13202.65, criteria: "Adapted non-native perennial forage seeding on degraded rangeland.", om: "Manage stocking rate and deferment (528) to prevent reinvasion." },

    // CPS 575 — Trails and Walkways
    "575_1": { practice: "575", scenarioNum: "76", name: "Rock/Gravel in Geocell on Geotextile, Walkway", unit: "sq ft", unitRate: 3.60, typicalUnits: 3600, typicalTotal: 12955.20, criteria: "Geocell-stabilized livestock/foot walkway (excludes vehicle roads; see 560).", om: "Top-dress gravel if geocells expose; keep side ditches clear." },
    "575_2": { practice: "575", scenarioNum: "78", name: "Walkway, Earth or Vegetated, Base Cost", unit: "each", unitRate: 167.56, typicalUnits: 1, typicalTotal: 167.56, pairedWith: "575_3", criteria: "Base layout for shaped earth/vegetated livestock lane; pair with 575_3.", om: "Maintain crowned surface and vegetated cover." },
    "575_3": { practice: "575", scenarioNum: "79", name: "Walkway, Earth or Vegetated, Implementation Cost", unit: "sq ft", unitRate: 0.54, typicalUnits: 3600, typicalTotal: 1944.00, pairedWith: "575_2", criteria: "Shaped earth/vegetated walkway area; pair with 575_2.", om: "Avoid wet-weather rutting; reseed bare spots." },
    "575_4": { practice: "575", scenarioNum: "80", name: "Walkway, Reinforced Concrete, Base Cost", unit: "each", unitRate: 1943.19, typicalUnits: 1, typicalTotal: 1943.19, pairedWith: "575_5", criteria: "Base mobilization/forming for concrete lane; pair with 575_5.", om: "Scrape manure off concrete lane; maintain side drainage." },
    "575_5": { practice: "575", scenarioNum: "81", name: "Walkway, Reinforced Concrete, Implementation Cost", unit: "cu yd", unitRate: 662.36, typicalUnits: 20, typicalTotal: 13247.20, pairedWith: "575_4", criteria: "Concrete volume for high-traffic lane/chute; pair with 575_4.", om: "Repair joint spalling and keep runoff diverted from streams." },
    "575_6": { practice: "575", scenarioNum: "82", name: "Walkway, Rock/Gravel Geotextile, Base Cost", unit: "each", unitRate: 1968.70, typicalUnits: 1, typicalTotal: 1968.70, pairedWith: "575_7", criteria: "Base mobilization/grading for aggregate walkway; pair with 575_7.", om: "Maintain side drainage and crown." },
    "575_7": { practice: "575", scenarioNum: "83", name: "Walkway, Rock/Gravel Geotextile, Implementation Cost", unit: "cu yd", unitRate: 60.80, typicalUnits: 60, typicalTotal: 3648.00, pairedWith: "575_6", criteria: "Aggregate/geotextile volume for livestock walkway; pair with 575_6.", om: "Re-grade ruts and replenish gravel as needed." },
    "575_8": { practice: "575", scenarioNum: "84", name: "Walkway, Wood Chips, Base Cost", unit: "each", unitRate: 475.04, typicalUnits: 1, typicalTotal: 475.04, pairedWith: "575_9", criteria: "Base setup for wood-chip walkway/trail; pair with 575_9.", om: "Keep chips out of wetland/stream channels." },
    "575_9": { practice: "575", scenarioNum: "85", name: "Walkway, Wood Chips, Implementation Cost", unit: "cu yd", unitRate: 90.51, typicalUnits: 40, typicalTotal: 3620.40, pairedWith: "575_8", criteria: "Wood-chip volume for low-impact trail; pair with 575_8.", om: "Top-dress wood chips as decomposition occurs." },
    "575_10": { practice: "575", scenarioNum: "116", name: "Boardwalk, Mud Sill Foundation", unit: "sq ft", unitRate: 17.40, typicalUnits: 32640, typicalTotal: 567803.62, criteria: "Elevated mud-sill boardwalk protecting sensitive wetland/nesting habitat from foot/ATV traffic.", om: "Inspect decking, fasteners, and sill settlement annually." },
    "575_11": { practice: "575", scenarioNum: "137", name: "Boardwalk, Pile Foundation", unit: "sq ft", unitRate: 101.71, typicalUnits: 1200, typicalTotal: 122057.19, criteria: "Pile-supported boardwalk across tidal/deep wetland or sensitive nesting habitat.", om: "Inspect pilings, stringers, and railings after storms." },

    // CPS 595 — Pest Management Conservation System
    "595_1": { practice: "595", scenarioNum: "313", name: "Prevention", unit: "ac", unitRate: 78.89, typicalUnits: 40, typicalTotal: 3155.65, criteria: "Baseline PAMS (Prevention, Avoidance, Monitoring, Suppression) integrated pest management.", om: "Maintain scouting logs and pesticide application records." },
    "595_2": { practice: "595", scenarioNum: "334", name: "Prevention and Resistance", unit: "ac", unitRate: 102.14, typicalUnits: 40, typicalTotal: 4085.76, criteria: "PAMS + mode-of-action rotation to prevent herbicide/insecticide resistance.", om: "Document active-ingredient rotation across seasons." },
    "595_3": { practice: "595", scenarioNum: "355", name: "Prevent and Mitigate", unit: "ac", unitRate: 117.69, typicalUnits: 40, typicalTotal: 4707.49, criteria: "PAMS + environmental risk mitigation (drift buffers, low-toxicity chemistries).", om: "Maintain no-spray buffers adjacent to 422 hedgerows, 390 buffers, and water." },
    "595_4": { practice: "595", scenarioNum: "376", name: "Precision Prevent and Mitigate", unit: "ac", unitRate: 126.19, typicalUnits: 40, typicalTotal: 5047.53, criteria: "PAMS + precision spot/rate-controlled application protecting pollinators and adjacent habitat.", om: "Calibrate precision nozzles/sensors; keep buffer records." },
    // CPS 601 — Vegetative Barrier
    "601_1": { practice: "601", scenarioNum: "2", name: "Seeded Barrier", unit: "ft", unitRate: 0.40, typicalUnits: 1000, typicalTotal: 395.05, criteria: "Narrow stiff-stemmed grass contour barrier slowing concentrated sheet flow (use 422 for woody wildlife hedgerow).", om: "Maintain dense basal stems; prevent sediment burial gaps." },
    "601_2": { practice: "601", scenarioNum: "3", name: "Vegetative Planting", unit: "ft", unitRate: 9.65, typicalUnits: 100, typicalTotal: 965.47, criteria: "Transplanted stiff-stemmed grass barrier on steeper cropland contours.", om: "Replant gaps; mow high outside nesting season." },
    "601_3": { practice: "601", scenarioNum: "22", name: "Plugs, Vetiver Grass", unit: "ft", unitRate: 12.13, typicalUnits: 302, typicalTotal: 3662.35, criteria: "Non-invasive vetiver grass plugs in warm/subtropical climates (disable in cold-winter states).", om: "Trim tops periodically to stimulate dense tillering." },
    // CPS 634 — Waste Transfer
    "634_1": { practice: "634", scenarioNum: "56", name: "Wastewater Catchment with Piping, Base Cost", unit: "each", unitRate: 17435.04, typicalUnits: 1, typicalTotal: 17435.04, pairedWith: "634_2", criteria: "Base structure/valving for 398 raceway/tank effluent catchment; pair with 634_2.", om: "Clean settling sump and screen; inspect valves." },
    "634_2": { practice: "634", scenarioNum: "57", name: "Wastewater Catchment with Piping, Implementation Cost", unit: "gal", unitRate: 2.64, typicalUnits: 5000, typicalTotal: 13200.00, pairedWith: "634_1", criteria: "Catchment storage volume (gal) for aquaculture/wastewater transfer; pair with 634_1.", om: "Remove accumulated solids before capacity drops below design volume." },
    "634_3": { practice: "634", scenarioNum: "58", name: "Wastewater Collection Basin, Base Cost", unit: "each", unitRate: 13929.77, typicalUnits: 1, typicalTotal: 13929.77, pairedWith: "634_4", criteria: "Base structure for effluent collection basin; pair with 634_4.", om: "Inspect basin liner/walls and overflow outlet." },
    "634_4": { practice: "634", scenarioNum: "59", name: "Wastewater Collection Basin, Implementation Cost", unit: "gal", unitRate: 1.60, typicalUnits: 10000, typicalTotal: 16000.00, pairedWith: "634_3", criteria: "Collection basin volume (gal); pair with 634_3.", om: "Pump/land-apply effluent per nutrient management plan." },
    "634_5": { practice: "634", scenarioNum: "64", name: "High-Density Polyethylene (HDPE) Pipe, Base Cost", unit: "each", unitRate: 6102.12, typicalUnits: 1, typicalTotal: 6102.12, pairedWith: "634_6", criteria: "Base mobilization/cleanouts for gravity HDPE effluent transfer pipe; pair with 634_6.", om: "Flush cleanouts periodically to prevent solids buildup." },
    "634_6": { practice: "634", scenarioNum: "65", name: "High-Density Polyethylene (HDPE) Pipe, Implementation Cost", unit: "lb", unitRate: 4.18, typicalUnits: 1200, typicalTotal: 5016.00, pairedWith: "634_5", criteria: "Pipe weight for HDPE waste transfer line; pair with 634_5.", om: "Inspect joints and outlet structure." },
    "634_7": { practice: "634", scenarioNum: "66", name: "Polyvinyl Chloride (PVC) Pipe, Base Cost", unit: "each", unitRate: 3668.97, typicalUnits: 1, typicalTotal: 3668.97, pairedWith: "634_8", criteria: "Base mobilization/valving for low-pressure PVC transfer pipe; pair with 634_8.", om: "Maintain air-relief and cleanout ports." },
    "634_8": { practice: "634", scenarioNum: "67", name: "Polyvinyl Chloride (PVC) Pipe, Implementation Cost", unit: "lb", unitRate: 2.72, typicalUnits: 1200, typicalTotal: 3264.00, pairedWith: "634_7", criteria: "Pipe weight for PVC waste transfer line; pair with 634_7.", om: "Flush line after solids transfer." },
    // CPS 642 — Water Well
    "642_1": { practice: "642", scenarioNum: "89", name: "Dug Well", unit: "each", unitRate: 21391.51, typicalUnits: 1, typicalTotal: 21391.51, criteria: "Large-diameter shallow dug well for low-yield aquifers supplying 614 (pair 533 + 516).", om: "Maintain sanitary wellhead seal, surface grading, and apron." },
    "642_2": { practice: "642", scenarioNum: "124", name: "Typical Well, Four Inch Diameter, Base Cost", unit: "each", unitRate: 7333.71, typicalUnits: 1, typicalTotal: 7333.71, pairedWith: "642_3", criteria: "Mobilization/wellhead base for 4-in. drilled livestock/wildlife well; pair with 642_3.", om: "Keep sanitary well cap sealed and wellhead fenced from livestock." },
    "642_3": { practice: "642", scenarioNum: "125", name: "Typical Well, Four Inch Diameter, Implementation Cost", unit: "ft", unitRate: 82.58, typicalUnits: 250, typicalTotal: 20645.00, pairedWith: "642_2", criteria: "Drilled casing depth (ft) for 4-in. well; pair with 642_2.", om: "Monitor static water level and pump draw-down." },
    "642_4": { practice: "642", scenarioNum: "126", name: "Typical Well, Six Inch Diameter, Base Cost", unit: "each", unitRate: 7030.86, typicalUnits: 1, typicalTotal: 7030.86, pairedWith: "642_5", criteria: "Mobilization/wellhead base for 6-in. drilled well (614 or 398 supply); pair with 642_5.", om: "Maintain sanitary seal and concrete wellhead pad." },
    "642_5": { practice: "642", scenarioNum: "127", name: "Typical Well, Six Inch Diameter, Implementation Cost", unit: "ft", unitRate: 99.17, typicalUnits: 300, typicalTotal: 29751.00, pairedWith: "642_4", criteria: "Drilled casing depth (ft) for 6-in. well; pair with 642_4.", om: "Test water quality/flow rate periodically." },
    "642_6": { practice: "642", scenarioNum: "128", name: "Typical Well, Eight Inch Diameter, Base Cost", unit: "each", unitRate: 10888.40, typicalUnits: 1, typicalTotal: 10888.40, pairedWith: "642_7", criteria: "Mobilization/wellhead base for 8-in. high-yield well; pair with 642_7.", om: "Inspect wellhead seal, casing, and backflow protection." },
    "642_7": { practice: "642", scenarioNum: "129", name: "Typical Well, Eight Inch Diameter, Implementation Cost", unit: "ft", unitRate: 85.92, typicalUnits: 350, typicalTotal: 30072.00, pairedWith: "642_6", criteria: "Drilled casing depth (ft) for 8-in. well; pair with 642_6.", om: "Maintain wellhead drainage and protective bollards." },
    "642_8": { practice: "642", scenarioNum: "122", name: "Typical Well, 10 Inch Diameter, Base Cost", unit: "each", unitRate: 12374.43, typicalUnits: 1, typicalTotal: 12374.43, pairedWith: "642_9", criteria: "Mobilization/wellhead base for 10-in. high-capacity well (397/398/646); pair with 642_9.", om: "Inspect sanitary seal, meter, and discharge check valve." },
    "642_9": { practice: "642", scenarioNum: "123", name: "Typical Well, 10 Inch Diameter, Implementation Cost", unit: "ft", unitRate: 156.04, typicalUnits: 400, typicalTotal: 62416.00, pairedWith: "642_8", criteria: "Drilled casing depth (ft) for 10-in. well; pair with 642_8.", om: "Record pumping hours and static water depth." },
    // CPS 656 — Constructed Wetland
    "656_1": { practice: "656", scenarioNum: "13", name: "Constructed Wetland, Base Cost", unit: "each", unitRate: 1896.61, typicalUnits: 1, typicalTotal: 1896.61, pairedWith: "656_2", criteria: "Base layout/inlet-outlet setup for wastewater/tile treatment wetland (not wildlife wetland; see 657); pair with 656_2.", om: "Maintain inlet distribution pipe and outlet water level." },
    "656_2": { practice: "656", scenarioNum: "14", name: "Constructed Wetland, Implementation Cost", unit: "ac", unitRate: 11640.68, typicalUnits: 1, typicalTotal: 11640.68, pairedWith: "656_1", criteria: "Constructed wetland cell area treating ag runoff/tile effluent; pair with 656_1.", om: "Harvest/manage emergent vegetation and remove accumulated sediment." },
    // CPS 666 — Forest Stand Improvement
    "666_1": { practice: "666", scenarioNum: "229", name: "Very Low Intensity, Low Complexity", unit: "ac", unitRate: 194.44, typicalUnits: 20, typicalTotal: 3888.84, criteria: "Light crop-tree release, snag creation, or cull removal in open stands.", om: "Protect cavity/den trees and mast-producing oaks/hickories." },
    "666_2": { practice: "666", scenarioNum: "250", name: "Low Intensity, Light Application", unit: "ac", unitRate: 489.74, typicalUnits: 20, typicalTotal: 9794.72, criteria: "Selective thinning to open canopy for woodland/savanna groundlayer (643/647).", om: "Follow with prescribed fire (338) to stimulate herbaceous response." },
    "666_3": { practice: "666", scenarioNum: "271", name: "Moderate Intensity, Light Application", unit: "ac", unitRate: 861.15, typicalUnits: 20, typicalTotal: 17222.99, criteria: "Moderate basal-area reduction with light slash/herbicide treatment.", om: "Control woody stump sprouts (314) and invasive understory (315)." },
    "666_4": { practice: "666", scenarioNum: "313", name: "Moderate Intensity, Moderate Application", unit: "ac", unitRate: 1095.71, typicalUnits: 20, typicalTotal: 21914.14, criteria: "Moderate thinning + midstory removal for oak-woodland or riparian stand vigor.", om: "Manage slash (384) and maintain 3-5 year burn rotation (338)." },
    "666_5": { practice: "666", scenarioNum: "292", name: "Moderate Intensity, Heavy Application", unit: "ac", unitRate: 1548.98, typicalUnits: 20, typicalTotal: 30979.57, criteria: "Moderate thinning with heavy cut-stump/foliar competition control.", om: "Monitor regeneration and protect leave trees from fire scorch." },
    "666_6": { practice: "666", scenarioNum: "334", name: "High Intensity, Low Complexity", unit: "ac", unitRate: 2064.84, typicalUnits: 20, typicalTotal: 41296.82, criteria: "Heavy overstory/midstory reduction in dense uniform stands.", om: "Stabilize skid trails (342) and manage heavy slash (384)." },
    "666_7": { practice: "666", scenarioNum: "355", name: "High Intensity, High Complexity", unit: "ac", unitRate: 3121.16, typicalUnits: 20, typicalTotal: 62423.21, criteria: "Intensive multi-story restoration thinning on steep/complex terrain.", om: "Monitor invasive species flush (315) and maintain fire regime (338)." },    
    // CPS 521 — Pond Sealing or Lining, Geomembrane or Geosynthetic Clay Liner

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
