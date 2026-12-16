// rates-config.js — National Baseline + State/Area-Specific Payment Rate, Scenario Toggle & Guardrail Profiles
var FISCAL_YEAR_CONFIG = {
  adminPin: "2027",
  defaultState: "NATIONAL",
  fiscalYearLabel: "FY 2027",
  resourceConcerns: {
  "ALL": {
    label: "🔄 Reset Primary Filter",
    codes: ["390", "395", "396", "398", "399", "400", "420", "422", "643", "645", "646", "647", "649", "657", "658", "659"]
  },
    "TERRESTRIAL": {
      label: "🦋 Terrestrial Wildlife & Pollinators",
      codes: ["390", "420", "422", "643", "645", "646", "647", "649", "657", "658", "659"]
    },
    "AQUATIC": {
      label: "🐟 Aquatic & Wetland Habitat",
      codes: ["390", "395", "396", "398", "399", "400", "422", "643", "646", "647", "649", "657", "658", "659"]
    },
    "WATER_HYDRO": {
      label: "💧 Water Quality, Hydrology & Flood Storage",
      codes: ["390", "643", "657", "658", "659"]
    },
    "PLANT_COND": {
      label: "🌱 Degraded Plant Condition",
      codes: ["390", "420", "643"]
    },
    "AIR_EROSION": {
      label: "🌬️ Air Quality & Soil / Bank Erosion",
      codes: ["390", "422", "643"]
    }
  },
  landUseDesignations: {
    "ALL": {
      label: "🔄 Reset Land Use Filter",
      codes: ["390", "395", "396", "398", "399", "400", "420", "422", "643", "645", "646", "647", "649", "657", "658", "659"]
    },
    "CROP": {
      label: "Crop",
      codes: ["390", "420", "422", "643", "645", "646", "647", "649", "657", "658"]
    },
    "PASTURE": {
      label: "Pasture",
      codes: ["390", "420", "422", "643", "645", "646", "647", "649", "657", "658", "659"]
    },
    "RANGE": {
      label: "Range",
      codes: ["390", "420", "643", "645", "647", "649", "657", "658", "659"]
    },
    "FOREST": {
      label: "Forest",
      codes: ["390", "420", "643", "645", "647", "649", "657", "658", "659"]
    },
    "ASSOC_AG": {
      label: "Associated Agricultural Land",
      codes: ["390", "420", "422", "643", "645", "646", "647", "649", "657", "658", "659"]
    },
    "FARMSTEAD": {
      label: "Farmstead",
      codes: ["420", "422", "645", "649", "658"]
    },
    "DEVELOPED": {
      label: "Developed Land",
      codes: ["420", "422", "645", "649"]
    },
    "WATER": {
      label: "Water",
      codes: ["390", "643", "646", "649", "657", "659"]
    },
    "OTHER_RURAL": {
      label: "Other Rural Land",
      codes: ["390", "420", "422", "643", "645", "646", "647", "649", "657", "658", "659"]
    }
  },

    nationalOverrides: {
    "420_1": { stateNote: "Guidance Note: Verify state payment schedule availability for seedlings/potted stock and planting equipment." },
    "420_3": { stateNote: "Guidance Note: Verify state payment schedule availability for herbaceous plugs and planting equipment." },
    "420_4": { stateNote: "Guidance Note: Check state payment schedule for maximum acreage caps on small-scale seeding and plugging." },
    "420_6": { stateNote: "Guidance Note: Check state payment schedule for maximum acreage caps per field on High Species Diversity plantings." },
    "420_7": { stateNote: "Guidance Note: Check state payment schedule for maximum acreage caps per field on Specialized Habitat plantings." },
    "420_9": { stateNote: "Guidance Note: Check state payment schedule for maximum acreage caps per field on High Species Diversity plantings." },
    "420_10": { stateNote: "Guidance Note: Check state payment schedule for maximum acreage caps per field on Specialized Habitat plantings." }
  },

  stateProfiles: {
    "NATIONAL": {
      label: "National Baseline (All Scenarios Open)",
      overrides: {}
    },
    "AL": {
      label: "Alabama (AL) — National Baseline",
      overrides: {}
    },
    "AK": {
      label: "Alaska (AK) — National Baseline",
      overrides: {}
    },
    "AZ": {
      label: "Arizona (AZ) — National Baseline",
      overrides: {}
    },
    "AR": {
      label: "Arkansas (AR) — National Baseline",
      overrides: {}
    },
    "CA": {
      label: "California (CA) — National Baseline",
      overrides: {}
    },
    "PR": {
      label: "Caribbean Area (PR/VI) — National Baseline",
      overrides: {}
    },
    "CO": {
      label: "Colorado (CO) — National Baseline",
      overrides: {}
    },
    "CT": {
      label: "Connecticut (CT) — National Baseline",
      overrides: {}
    },
    "DE": {
      label: "Delaware (DE) — National Baseline",
      overrides: {}
    },
    "FL": {
      label: "Florida (FL) — National Baseline",
      overrides: {}
    },
    "GA": {
      label: "Georgia (GA) — National Baseline",
      overrides: {}
    },
    "HI": {
      label: "Hawaii (HI) — National Baseline",
      overrides: {}
    },
    "ID": {
      label: "Idaho (ID) — National Baseline",
      overrides: {}
    },
    "IL": {
      label: "Illinois (IL) — National Baseline",
      overrides: {}
    },
    "IN": {
      label: "Indiana (IN) — National Baseline",
      overrides: {}
    },
    "IA": {
      label: "Iowa (IA) — State-Calibrated",
      overrides: {
        "643_4": {
          techSpec: "Iowa Technical Guardrail: Apply only in seasonally dry ephemeral gullies or incised headcuts where low-tech rock structures (Zuni bowls, one-rock dams, rock rundowns) are installed in sequences of 3 to 5 structures."
        },
        "643_5": { enabled: false },
        "643_6": { enabled: false },
        "643_7": { enabled: false },
        "643_8": { enabled: false },
        "643_9": { enabled: false },
        "643_10": { enabled: false },
        "643_11": { enabled: false },
        "643_12": { enabled: false },
        "646_5": { enabled: false },
        "649_18": { enabled: false }
      }
    },
    "KS": {
      label: "Kansas (KS) — State-Calibrated",
      overrides: {
        "420_6": { stateNote: "Kansas Cost-List Rule: High Species Diversity plantings may only be used on a maximum of 5 acres per field." },
        "420_9": { stateNote: "Kansas Cost-List Rule: High Species Diversity plantings may only be used on a maximum of 5 acres per field." },
        "643_4": {
          techSpec: "Kansas Technical Guardrail: Appropriate in drier western/central regions in seasonally dry ephemeral gullies that flow only after rain; install Zuni bowls, one-rock dams, or rock rundowns in sequences of 3 to 5 structures."
        },
        "643_5": { enabled: false },
        "643_6": { enabled: false },
        "643_7": { enabled: false },
        "643_8": { enabled: false },
        "643_9": { enabled: false },
        "643_10": { enabled: false },
        "643_11": { enabled: false },
        "643_12": { enabled: false }
      }
    },
    "KY": {
      label: "Kentucky (KY) — National Baseline",
      overrides: {}
    },
    "LA": {
      label: "Louisiana (LA) — National Baseline",
      overrides: {}
    },
    "ME": {
      label: "Maine (ME) — National Baseline",
      overrides: {}
    },
    "MD": {
      label: "Maryland (MD) — National Baseline",
      overrides: {}
    },
    "MA": {
      label: "Massachusetts (MA) — National Baseline",
      overrides: {}
    },
    "MI": {
      label: "Michigan (MI) — National Baseline",
      overrides: {}
    },
    "MN": {
      label: "Minnesota (MN) — National Baseline",
      overrides: {}
    },
    "MS": {
      label: "Mississippi (MS) — National Baseline",
      overrides: {}
    },
    "MO": {
      label: "Missouri (MO) — National Baseline",
      overrides: {}
    },
        "MT": {
      label: "Montana (MT) — National Baseline",
      overrides: {}
    },
    "NE": {
      label: "Nebraska (NE) — National Baseline",
      overrides: {}
    },
    "NV": {
      label: "Nevada (NV) — National Baseline",
      overrides: {}
    },
    "NH": {
      label: "New Hampshire (NH) — National Baseline",
      overrides: {}
    },
    "NJ": {
      label: "New Jersey (NJ) — National Baseline",
      overrides: {}
    },
    "NM": {
      label: "New Mexico (NM) — National Baseline",
      overrides: {}
    },
    "NY": {
      label: "New York (NY) — National Baseline",
      overrides: {}
    },
    "NC": {
      label: "North Carolina (NC) — National Baseline",
      overrides: {}
    },
    "ND": {
      label: "North Dakota (ND) — National Baseline",
      overrides: {}
    },
    "OH": {
      label: "Ohio (OH) — National Baseline",
      overrides: {}
    },
    "OK": {
      label: "Oklahoma (OK) — National Baseline",
      overrides: {}
    },
    "OR": {
      label: "Oregon (OR) — National Baseline",
      overrides: {}
    },
    "PIA": {
      label: "Pacific Islands Area (PIA) — National Baseline",
      overrides: {}
    },
    "PA": {
      label: "Pennsylvania (PA) — National Baseline",
      overrides: {}
    },
    "RI": {
      label: "Rhode Island (RI) — National Baseline",
      overrides: {}
    },
    "SC": {
      label: "South Carolina (SC) — National Baseline",
      overrides: {}
    },
    "SD": {
      label: "South Dakota (SD) — National Baseline",
      overrides: {}
    },
    "TN": {
      label: "Tennessee (TN) — National Baseline",
      overrides: {}
    },
    "TX": {
      label: "Texas (TX) — National Baseline",
      overrides: {}
    },
    "UT": {
      label: "Utah (UT) — National Baseline",
      overrides: {}
    },
    "VT": {
      label: "Vermont (VT) — National Baseline",
      overrides: {}
    },
    "VA": {
      label: "Virginia (VA) — National Baseline",
      overrides: {}
    },
    "WA": {
      label: "Washington (WA) — National Baseline",
      overrides: {}
    },
    "WV": {
      label: "West Virginia (WV) — National Baseline",
      overrides: {}
    },
    "WI": {
      label: "Wisconsin (WI) — National Baseline",
      overrides: {}
    },
    "WY": {
      label: "Wyoming (WY) — National Baseline",
      overrides: {}
    }
  }
};

var BASE_PRACTICES_CLONE = null;
var BASE_SCENARIOS_CLONE = null;

function applyStateProfile(stateCode) {
  if (typeof PRACTICES === "undefined" || typeof FISCAL_YEAR_CONFIG === "undefined") return;

  if (!BASE_PRACTICES_CLONE) {
    BASE_PRACTICES_CLONE = JSON.parse(JSON.stringify(PRACTICES));
  }
  if (!BASE_SCENARIOS_CLONE && typeof SCENARIOS !== "undefined") {
    BASE_SCENARIOS_CLONE = JSON.parse(JSON.stringify(SCENARIOS));
  }

  // Restore pristine baseline PRACTICES
  var freshPractices = JSON.parse(JSON.stringify(BASE_PRACTICES_CLONE));
  Object.keys(PRACTICES).forEach(function (k) { delete PRACTICES[k]; });
  Object.keys(freshPractices).forEach(function (k) { PRACTICES[k] = freshPractices[k]; });

  // Restore pristine baseline SCENARIOS
  if (typeof SCENARIOS !== "undefined" && BASE_SCENARIOS_CLONE) {
    var freshScenarios = JSON.parse(JSON.stringify(BASE_SCENARIOS_CLONE));
    SCENARIOS.length = 0;
    freshScenarios.forEach(function (item) { SCENARIOS.push(item); });
  }

  var profile = (FISCAL_YEAR_CONFIG.stateProfiles && FISCAL_YEAR_CONFIG.stateProfiles[stateCode])
    ? FISCAL_YEAR_CONFIG.stateProfiles[stateCode]
    : { overrides: {} };

  var mergedOverrides = {};
  var nat = FISCAL_YEAR_CONFIG.nationalOverrides || {};
  Object.keys(nat).forEach(function (id) {
    mergedOverrides[id] = Object.assign({}, nat[id]);
  });
  var st = profile.overrides || {};
  Object.keys(st).forEach(function (id) {
    mergedOverrides[id] = Object.assign({}, mergedOverrides[id] || {}, st[id]);
  });

  // Update SCENARIOS array
  if (typeof SCENARIOS !== "undefined") {
    for (var i = SCENARIOS.length - 1; i >= 0; i--) {
      var s = SCENARIOS[i];
      var patch = mergedOverrides[s.id];
      if (patch) {
        if (patch.enabled === false) {
          SCENARIOS.splice(i, 1);
          continue;
        }
        if (patch.rate) s.rate = patch.rate;
        if (patch.typicalTotal) s.typicalTotal = patch.typicalTotal;
        if (patch.capp) s.capp = patch.capp;
        if (patch.stateNote) s.stateNote = patch.stateNote;
        if (patch.techSpec) s.techSpec = patch.techSpec;
      }
    }
  }

  // Apply overrides & prune disabled branches in PRACTICES
  Object.values(PRACTICES).forEach(function (practice) {
    var disabledNodes = {};

    Object.keys(practice.nodes).forEach(function (nodeId) {
      var node = practice.nodes[nodeId];
      if (node.type === "result" && node.scenarioId && mergedOverrides[node.scenarioId]) {
        var patch = mergedOverrides[node.scenarioId];
        if (patch.enabled === false) {
          disabledNodes[nodeId] = true;
          return;
        }
        if (patch.stateNote) node.stateNote = patch.stateNote;
        if (patch.techSpec) node.techSpec = patch.techSpec;

        var matchedScenario = (typeof SCENARIOS !== "undefined")
          ? SCENARIOS.find(function (sc) { return sc.id === node.scenarioId; })
          : null;
        if (matchedScenario && (patch.rate || patch.typicalTotal)) {
          var unitShort = matchedScenario.unit.toLowerCase();
          var rateVal = patch.rate || matchedScenario.rate;
          var totVal = patch.typicalTotal || matchedScenario.typicalTotal;
          node.title = "Scenario " + matchedScenario.scenarioNum + " \u2014 " + matchedScenario.name +
            " (" + rateVal + "/" + unitShort +
            (totVal && totVal !== "N/A" ? " | Typ. " + matchedScenario.typicalSize + " = " + totVal : "") + ")";
        }
      }
    });

    var changed = true;
    while (changed) {
      changed = false;
      Object.keys(practice.nodes).forEach(function (nodeId) {
        if (disabledNodes[nodeId]) return;
        var node = practice.nodes[nodeId];
        if (node.options && Array.isArray(node.options)) {
          var beforeLen = node.options.length;
          node.options = node.options.filter(function (opt) { return !disabledNodes[opt.next]; });
          if (node.options.length !== beforeLen) changed = true;
          if (node.options.length === 0) {
            disabledNodes[nodeId] = true;
            changed = true;
          }
        }
      });
    }
  });
}

