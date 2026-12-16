// app.js — National/State Profile Selector, 3-Tier Filter, Synced CAPP/CPPE Drawer, Admin Panel & Flowchart Controller
var currentPracticeCode = null;
var currentNodeId = null;
var stepHistory = [];
var activePrimaryRc = "ALL";
var activeSecondaryRcs = [];
var activeHabitatFilter = "ALL";
var activeStateCode = localStorage.getItem("nrcs_selected_state") || "NATIONAL";
var activeStateCode = localStorage.getItem("nrcs_selected_state") || "NATIONAL";
var selectedSupportingCodes = [];
var selectedSupportingScenarios = {};
var activeSupportingPickerCode = null;
var showPlanSummaryView = false;

var currentCappState = {
  practiceCode: null,
  landUse: "ALL",
  narrativeCode: null
};

document.addEventListener("DOMContentLoaded", function () {
  if (typeof PRACTICES === "undefined") {
    var selector = document.getElementById("practice-selector");
    if (selector) {
      selector.innerHTML = '<div class="node-stop"><strong>Data Error:</strong> Flowchart data failed to load. Check Console (F12).</div>';
    }
    return;
  }
  if (typeof hydrateDecoupledCatalogs === "function") {
    hydrateDecoupledCatalogs();
  }
  initStateSelector();
  renderHabitatFilterBar();
  renderPracticeCards();
});

function formatCurrencyAmount(num) {
  if (typeof num !== "number" || isNaN(num)) return "";
  return "$" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getLandUseDesignations() {
  if (typeof FISCAL_YEAR_CONFIG === "undefined" || !FISCAL_YEAR_CONFIG) {
    return {};
  }
  return FISCAL_YEAR_CONFIG.landUseDesignations || FISCAL_YEAR_CONFIG.habitatSystems || {};
}

function hydrateDecoupledCatalogs() {

  if (typeof PRACTICES === "undefined") return;

  Object.keys(PRACTICES).forEach(function (code) {
    var p = PRACTICES[code];

    // 1. Hydrate 5-Year CPS Metadata from data-practices.js
    if (typeof PRACTICE_CATALOG !== "undefined" && PRACTICE_CATALOG[code]) {
      var meta = PRACTICE_CATALOG[code];
      p.name = meta.name || p.name;
      p.category = meta.category || p.category;
      p.rcSummary = meta.rcSummary || p.rcSummary;
      p.supportingPractices = meta.supportingPractices || p.supportingPractices;
      p.lifespan = meta.lifespan || p.lifespan;
      var cappFy = (typeof CAPP_CATALOG !== "undefined" && CAPP_CATALOG.fiscalYear) ? CAPP_CATALOG.fiscalYear : "FY27";
      var schedFy = (typeof PAYMENT_SCHEDULES !== "undefined" && PAYMENT_SCHEDULES.fiscalYear) ? PAYMENT_SCHEDULES.fiscalYear : "FY26";
      p.source = (meta.cpsRevision || p.source) + ", " + cappFy + " CAPP & " + schedFy + " Scenarios";
    }

    // 2. Hydrate Annual CAPP Narratives from data-capp.js (supports both CAPP_DATA and CAPP_CATALOG)
    var cappPrac = (typeof CAPP_DATA !== "undefined" && CAPP_DATA[code]) ? CAPP_DATA[code] : null;
    if (cappPrac && cappPrac.narratives) {
      var nKeys = Object.keys(cappPrac.narratives);
      if (!p.cappCode && nKeys.length > 0) {
        p.cappCode = nKeys[0] + " — " + cappPrac.narratives[nKeys[0]].title;
      }
      if (p.nodes) {
        Object.keys(p.nodes).forEach(function (nodeKey) {
          var node = p.nodes[nodeKey];
          if (node.type === "capp" && Array.isArray(node.options)) {
            node.options.forEach(function (opt) {
              if (!opt.label && opt.cappCode) {
                var cleanCode = opt.cappCode.split("/")[0].trim();
                if (cappPrac.narratives[opt.cappCode]) {
                  opt.label = opt.cappCode + " — " + cappPrac.narratives[opt.cappCode].title;
                } else if (cappPrac.narratives[cleanCode]) {
                  opt.label = opt.cappCode + " — " + cappPrac.narratives[cleanCode].title;
                } else {
                  opt.label = opt.cappCode;
                }
              }
            });
          }
        });
      }
    }

    if (typeof CAPP_CATALOG !== "undefined" && CAPP_CATALOG.narratives && CAPP_CATALOG.narratives[code]) {
      var cappEntry = CAPP_CATALOG.narratives[code];
      if (cappEntry.defaultCapp) {
        p.cappCode = cappEntry.defaultCapp;
      }
      if (p.nodes && cappEntry.codes) {
        Object.keys(p.nodes).forEach(function (nodeKey) {
          var node = p.nodes[nodeKey];
          if (node.type === "capp" && Array.isArray(node.options)) {
            node.options.forEach(function (opt) {
              if (opt.cappCode && cappEntry.codes[opt.cappCode]) {
                opt.label = opt.cappCode + " — " + cappEntry.codes[opt.cappCode];
              }
            });
          }
        });
      }
    }

    // 3. Hydrate Annual Payment Schedule Rates, Criteria & O&M from data-payment-schedules.js
    if (typeof PAYMENT_SCHEDULES !== "undefined" && PAYMENT_SCHEDULES.scenarios && p.nodes) {
      Object.keys(p.nodes).forEach(function (nodeKey) {
        var node = p.nodes[nodeKey];
        if (node.type === "result" && node.scenarioId && PAYMENT_SCHEDULES.scenarios[node.scenarioId]) {
          var sc = PAYMENT_SCHEDULES.scenarios[node.scenarioId];
          if (sc.customDisplay) {
            node.title = sc.customDisplay;
          } else {
            var rateStr = formatCurrencyAmount(sc.unitRate) + "/" + sc.unit;
            var typStr = (sc.typicalUnits !== null && sc.typicalTotal !== null)
              ? " | Typ. " + sc.typicalUnits.toLocaleString("en-US") + " " + sc.unit + " = " + formatCurrencyAmount(sc.typicalTotal)
              : "";
            node.title = "Scenario " + sc.scenarioNum + " — " + sc.name + " (" + rateStr + typStr + ")";
          }
          if (sc.criteria) node.criteria = sc.criteria;
          if (sc.om) node.om = sc.om;
        }
      });
    }
  });
}

function initStateSelector() {
  var fySub = document.getElementById("header-fy-subtitle");
  if (fySub && typeof FISCAL_YEAR_CONFIG !== "undefined" && FISCAL_YEAR_CONFIG.fiscalYearLabel) {
    fySub.textContent = FISCAL_YEAR_CONFIG.fiscalYearLabel;
  }

  var selectEl = document.getElementById("state-select");
  if (!selectEl || typeof FISCAL_YEAR_CONFIG === "undefined" || !FISCAL_YEAR_CONFIG.stateProfiles) return;

  var profiles = FISCAL_YEAR_CONFIG.stateProfiles;
  selectEl.innerHTML = "";
  Object.keys(profiles).forEach(function (code) {
    var opt = document.createElement("option");
    opt.value = code;
    opt.textContent = profiles[code].label;
    if (code === activeStateCode) opt.selected = true;
    selectEl.appendChild(opt);
  });

  changeStateProfile(activeStateCode, true);
}

function changeStateProfile(code, skipRender) {
  activeStateCode = code;
  localStorage.setItem("nrcs_selected_state", code);
  if (typeof applyStateProfile === "function") {
    applyStateProfile(code);
  }
  var statusEl = document.getElementById("state-profile-status");
  if (statusEl && FISCAL_YEAR_CONFIG.stateProfiles[code]) {
    statusEl.textContent = FISCAL_YEAR_CONFIG.stateProfiles[code].label;
  }
  if (!skipRender) {
    if (currentPracticeCode) {
      (currentPracticeCode);
    } else {
      renderPracticeCards();
    }
  }
}

function getPrimaryRcMap() {
  if (typeof RESOURCE_CONCERNS !== "undefined" && RESOURCE_CONCERNS.primary) {
    return RESOURCE_CONCERNS.primary;
  }
  return (typeof FISCAL_YEAR_CONFIG !== "undefined" && FISCAL_YEAR_CONFIG.resourceConcerns) ? FISCAL_YEAR_CONFIG.resourceConcerns : {};
}

function getSecondaryRcMap() {
  if (typeof RESOURCE_CONCERNS !== "undefined" && RESOURCE_CONCERNS.secondary) {
    return RESOURCE_CONCERNS.secondary;
  }
  return (typeof FISCAL_YEAR_CONFIG !== "undefined" && FISCAL_YEAR_CONFIG.secondaryResourceConcerns) ? FISCAL_YEAR_CONFIG.secondaryResourceConcerns : getPrimaryRcMap();
}

function setPrimaryRcFilter(key) {
  activePrimaryRc = key;
  if (key === "ALL") {
    activeSecondaryRcs = [];
  } else {
    activeSecondaryRcs = activeSecondaryRcs.filter(function (k) { return k !== key; });
  }
  renderHabitatFilterBar();
  renderPracticeCards();
}

function toggleSecondaryRcFilter(key) {
  var idx = activeSecondaryRcs.indexOf(key);
  if (idx === -1) {
    activeSecondaryRcs.push(key);
  } else {
    activeSecondaryRcs.splice(idx, 1);
  }
  renderHabitatFilterBar();
  renderPracticeCards();
}

function setHabitatFilter(key) {
  activeHabitatFilter = key;
  renderHabitatFilterBar();
  renderPracticeCards();
}

function resolveCappLandUseFromFilter() {
  if (!activeHabitatFilter || activeHabitatFilter === "ALL") return "ALL";
  var validList = (typeof CAPP_LAND_USES !== "undefined") ? CAPP_LAND_USES : [];
  if (validList.indexOf(activeHabitatFilter) !== -1) return activeHabitatFilter;

 var landUseMap = getLandUseDesignations();
  var rawLabel = (landUseMap && landUseMap[activeHabitatFilter] && landUseMap[activeHabitatFilter].label)
    ? landUseMap[activeHabitatFilter].label
    : String(activeHabitatFilter);

  var norm = (activeHabitatFilter + " " + rawLabel).toLowerCase();
  if (norm.indexOf("associated") !== -1) return "Associated Ag Land";
  if (norm.indexOf("crop") !== -1) return "Crop";
  if (norm.indexOf("develop") !== -1) return "Developed Land";
  if (norm.indexOf("farmstead") !== -1) return "Farmstead";
  if (norm.indexOf("forest") !== -1) return "Forest";
  if (norm.indexOf("other rural") !== -1 || norm.indexOf("rural") !== -1) return "Other Rural Land";
  if (norm.indexOf("pasture") !== -1) return "Pasture";
  if (norm.indexOf("range") !== -1) return "Range";
  if (norm.indexOf("water") !== -1) return "Water";

  for (var i = 0; i < validList.length; i++) {
    if (norm.indexOf(validList[i].toLowerCase()) !== -1) return validList[i];
  }
  return "ALL";
}

function getSelectedConcernKeywords() {
  var keywords = [];
  var rcs = getPrimaryRcMap();
  var secRcs = getSecondaryRcMap();
  if (activePrimaryRc && activePrimaryRc !== "ALL" && rcs[activePrimaryRc]) {
    keywords.push(rcs[activePrimaryRc].label.toLowerCase());
  }
  activeSecondaryRcs.forEach(function (k) {
    if (secRcs[k] && secRcs[k].label) {
      keywords.push(secRcs[k].label.toLowerCase());
    }
  });
  return keywords;
}

function matchesSelectedResourceConcern(row) {
  var keywords = getSelectedConcernKeywords();
  if (keywords.length === 0) return false;
  var haystack = ((row.concern || "") + " " + (row.component || "") + " " + (row.category || "")).toLowerCase();
  return keywords.some(function (kw) {
    var cleanKw = kw.replace(/\(.*?\)/g, "").trim();
    return cleanKw.length > 3 && haystack.indexOf(cleanKw) !== -1;
  });
}

function renderHabitatFilterBar() {
  var bar = document.getElementById("habitat-filter-bar");
  if (!bar || typeof FISCAL_YEAR_CONFIG === "undefined") return;

  bar.style.display = "block";
  bar.innerHTML = "";
  var rcs = getPrimaryRcMap();
  var secRcs = getSecondaryRcMap();
  var landUseMap = getLandUseDesignations();

  // Tier 1: Primary Resource Concern — Animal Category
  var tier1Wrap = document.createElement("div");
  tier1Wrap.style.cssText = "margin-bottom:10px; padding:10px 12px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px;";
  tier1Wrap.innerHTML = '<div style="font-size:clamp(0.84rem, 1.4vw, 0.96rem); font-weight:800; color:#14532d; text-transform:uppercase; letter-spacing:0.03em; margin-bottom:8px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Tier 1 &mdash; Primary Resource Concern: Animal Category (May 2026 Policy)</div>';

  function makeTier1Btn(key, customText) {
    var isActive = activePrimaryRc === key;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = customText || rcs[key].label;
    btn.style.cssText = isActive
      ? "width:100%; padding:7px 9px; border-radius:6px; border:2px solid #14532d; background:#14532d; color:#ffffff; font-size:0.76rem; font-weight:700; cursor:pointer; text-align:left;"
      : "width:100%; padding:7px 9px; border-radius:6px; border:1px solid #86efac; background:#ffffff; color:#14532d; font-size:0.76rem; font-weight:600; cursor:pointer; text-align:left;";
    btn.onclick = function () { setPrimaryRcFilter(key); };
    return btn;
  }

   if (rcs["ALL"]) {
    var allRow = document.createElement("div");
    allRow.style.cssText = "margin-bottom:8px;";
    var tier1ResetBtn = makeTier1Btn("ALL", "🔄 Reset Primary Filter");
    tier1ResetBtn.style.width = "50%";
    tier1ResetBtn.style.minWidth = "260px";
    tier1ResetBtn.style.fontSize = "clamp(0.84rem, 1.4vw, 0.96rem)";
    tier1ResetBtn.style.fontWeight = "800";
    allRow.appendChild(tier1ResetBtn);
    tier1Wrap.appendChild(allRow);
  }

  var upperSplit = document.createElement("div");
  upperSplit.style.cssText = "display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:8px;";

  var terrBox = document.createElement("div");
  terrBox.style.cssText = "padding:8px; background:#ffffff; border:1px solid #bbf7d0; border-radius:6px;";
  terrBox.innerHTML = '<div style="font-size:0.71rem; font-weight:800; color:#166534; text-transform:uppercase; margin-bottom:5px;">Terrestrial Habitat Concern</div>';
  if (rcs["TERRESTRIAL_WILDLIFE"]) {
    terrBox.appendChild(makeTier1Btn("TERRESTRIAL_WILDLIFE"));
  }
  upperSplit.appendChild(terrBox);

  var aquaBox = document.createElement("div");
  aquaBox.style.cssText = "padding:8px; background:#ffffff; border:1px solid #bbf7d0; border-radius:6px;";
  aquaBox.innerHTML = '<div style="font-size:0.71rem; font-weight:800; color:#166534; text-transform:uppercase; margin-bottom:5px;">Aquatic Habitat Concerns</div>';
  if (rcs["AQUATIC_ORGANISMS"]) {
    aquaBox.appendChild(makeTier1Btn("AQUATIC_ORGANISMS"));
  }
  if (rcs["ELEVATED_WATER_TEMP"]) {
    var subWrap = document.createElement("div");
    subWrap.style.cssText = "margin-top:5px; padding-left:14px; border-left:2px solid #86efac;";
    subWrap.appendChild(makeTier1Btn("ELEVATED_WATER_TEMP", "↳ " + rcs["ELEVATED_WATER_TEMP"].label));
    aquaBox.appendChild(subWrap);
  }
  upperSplit.appendChild(aquaBox);
  tier1Wrap.appendChild(upperSplit);

  if (rcs[activePrimaryRc]) {
    var rcObj = rcs[activePrimaryRc];
    var critBox = document.createElement("div");
    critBox.style.cssText = "margin-top:8px; padding:7px 10px; background:#ffffff; border-left:4px solid #15803d; border-radius:4px; font-size:0.77rem; color:#1f2937; line-height:1.35;";
    critBox.innerHTML =
      '<div><strong>Hierarchy:</strong> ' + (rcObj.category || "Animal Category") + ' &rarr; <em>' + (rcObj.upperTier || "") + '</em></div>' +
      (rcObj.objective ? '<div style="margin-top:2px;"><strong>Objective:</strong> ' + String(rcObj.objective).replace("Show all 20 ESD-WBio and ESD-AqEco primary and co-lead standards", "Show all 16 ESD-WBio and ESD-AqEco primary biology standards") + '</div>' : '') +
      (rcObj.criteria ? '<div style="margin-top:2px;"><strong>Planning Criteria:</strong> ' + rcObj.criteria + '</div>' : '');
    tier1Wrap.appendChild(critBox);
  }
  bar.appendChild(tier1Wrap);

  // Tier 2: Secondary Resource Concerns
  var tier2Wrap = document.createElement("div");
  tier2Wrap.style.cssText = "margin-bottom:10px; padding:10px 12px; background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px;";
  tier2Wrap.innerHTML = '<div style="font-size:clamp(0.84rem, 1.4vw, 0.96rem); font-weight:800; color:#1e3a8a; text-transform:uppercase; letter-spacing:0.03em; margin-bottom:8px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Tier 2 &mdash; Secondary Resource Concerns (May 2026 Official List &mdash; Optional Multi-Select)</div>';
  var tier2Grid = document.createElement("div");
  tier2Grid.style.cssText = "display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:6px;";

  Object.keys(secRcs).forEach(function (key) {
    var isPrimary = activePrimaryRc === key;
    var isSelected = activeSecondaryRcs.indexOf(key) !== -1;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.disabled = isPrimary;
    btn.textContent = (isSelected ? "☑ " : "☐ ") + secRcs[key].label;
    btn.style.cssText = isPrimary
      ? "width:100%; padding:6px 8px; border-radius:6px; border:1px dashed #93c5fd; background:#e2e8f0; color:#64748b; font-size:0.74rem; font-weight:600; cursor:not-allowed; text-align:left;"
      : isSelected
        ? "width:100%; padding:6px 8px; border-radius:6px; border:2px solid #1d4ed8; background:#1d4ed8; color:#ffffff; font-size:0.74rem; font-weight:700; cursor:pointer; text-align:left;"
        : "width:100%; padding:6px 8px; border-radius:6px; border:1px solid #93c5fd; background:#ffffff; color:#1e3a8a; font-size:0.74rem; font-weight:600; cursor:pointer; text-align:left;";
    btn.onclick = function () { toggleSecondaryRcFilter(key); };
    tier2Grid.appendChild(btn);
  });
  tier2Wrap.appendChild(tier2Grid);
  bar.appendChild(tier2Wrap);

  // Tier 3: NRCS Official Land Use Designations
    bar.appendChild(tier2Wrap);

  // Tier 3: NRCS Official Land Use Designations
  var systems = getLandUseDesignations();
  var tier3Wrap = document.createElement("div");
  tier3Wrap.style.cssText = "padding:10px 12px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px;";
  tier3Wrap.innerHTML = '<div style="font-size:clamp(0.84rem, 1.4vw, 0.96rem); font-weight:800; color:#334155; text-transform:uppercase; letter-spacing:0.03em; margin-bottom:8px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Tier 3 &mdash; NRCS Official Land Use Designation (NPPH Part 600 &mdash; Optional Filter)</div>';

  var tier3Wrap = document.createElement("div");
  tier3Wrap.style.cssText = "padding:10px 12px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px;";
  tier3Wrap.innerHTML = '<div style="font-size:clamp(0.84rem, 1.4vw, 0.96rem); font-weight:800; color:#334155; text-transform:uppercase; letter-spacing:0.03em; margin-bottom:8px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Tier 3 &mdash; NRCS Official Land Use Designation (NPPH Part 600 &mdash; Optional Filter)</div>';

    function makeTier3Btn(key) {
    var isActive = activeHabitatFilter === key;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = (key === "ALL") ? "🔄 Reset Land Use Filter" : systems[key].label;
    btn.style.cssText = isActive
      ? "width:100%; padding:7px 9px; border-radius:6px; border:2px solid #334155; background:#334155; color:#ffffff; font-size:0.75rem; font-weight:700; cursor:pointer; text-align:left;"
      : "width:100%; padding:7px 9px; border-radius:6px; border:1px solid #cbd5e1; background:#ffffff; color:#334155; font-size:0.75rem; font-weight:600; cursor:pointer; text-align:left;";
    btn.onclick = function () { setHabitatFilter(key); };
    return btn;
  }

  if (systems["ALL"]) {
    var allLuRow = document.createElement("div");
    allLuRow.style.cssText = "margin-bottom:8px;";
    var tier3ResetBtn = makeTier3Btn("ALL");
    var isLuAllActive = activeHabitatFilter === "ALL";
    tier3ResetBtn.style.cssText = isLuAllActive
      ? "width:50%; min-width:260px; padding:7px 9px; border-radius:6px; border:2px solid #14532d; background:#14532d; color:#ffffff; font-size:clamp(0.84rem, 1.4vw, 0.96rem); font-weight:800; cursor:pointer; text-align:left;"
      : "width:50%; min-width:260px; padding:7px 9px; border-radius:6px; border:2px solid #15803d; background:#dcfce7; color:#14532d; font-size:clamp(0.84rem, 1.4vw, 0.96rem); font-weight:800; cursor:pointer; text-align:left;";
    allLuRow.appendChild(tier3ResetBtn);
    tier3Wrap.appendChild(allLuRow);
  }

  var tier3Grid = document.createElement("div");
  tier3Grid.style.cssText = "display:grid; grid-template-columns:repeat(auto-fit, minmax(175px, 1fr)); gap:6px;";

  Object.keys(systems).forEach(function (key) {
    if (key === "ALL") return;
    tier3Grid.appendChild(makeTier3Btn(key));
  });
  tier3Wrap.appendChild(tier3Grid);
  bar.appendChild(tier3Wrap);
}

function isPracticeEligibleForLandUse(practiceCode, filterKey) {
  if (!filterKey || filterKey === "ALL") return true;

  var codeStr = String(practiceCode);

  function normalizeLandUse(label) {
    var s = String(label || "")
      .toLowerCase()
      .replace(/\./g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (s === "other" || s === "other rural" || s === "other rural land") return "other rural land";
    if (s === "associated ag" || s === "associated ag land") return "associated ag land";
    if (s === "developed" || s === "developed land") return "developed land";
    if (s === "protected" || s === "protected land") return "protected";
    return s;
  }

  var filterTargetMap = {
    "CROP": "crop",
    "PASTURE": "pasture",
    "RANGE": "range",
    "FOREST": "forest",
    "PROTECTED": "protected",
    "PROTECTED_LAND": "protected",
    "ASSOC_AG": "associated ag land",
    "ASSOCIATED_AG": "associated ag land",
    "ASSOCIATED_AG_LAND": "associated ag land",
    "FARMSTEAD": "farmstead",
    "DEVELOPED": "developed land",
    "DEVELOPED_LAND": "developed land",
    "WATER": "water",
    "OTHER_RURAL": "other rural land",
    "OTHER_RURAL_LAND": "other rural land"
  };

  var landUseMap = getLandUseDesignations();  
  var systemLabel = (landUseMap && landUseMap[filterKey] && landUseMap[filterKey].label)
    ? landUseMap[filterKey].label
    : "";

  var target = filterTargetMap[filterKey] || normalizeLandUse(systemLabel || filterKey.replace(/_/g, " "));

  var landUses = null;
  if (typeof CPPE_LAND_USE_ELIGIBILITY !== "undefined" && Array.isArray(CPPE_LAND_USE_ELIGIBILITY[codeStr])) {
    landUses = CPPE_LAND_USE_ELIGIBILITY[codeStr];
  } else if (typeof CPPE_DATA !== "undefined" && CPPE_DATA[codeStr] && Array.isArray(CPPE_DATA[codeStr].landUses)) {
    landUses = CPPE_DATA[codeStr].landUses;
  }

  if (landUses) {
    return landUses.some(function (lu) {
      return normalizeLandUse(lu) === target;
    });
  }

  var habitatCodes = (landUseMap && landUseMap[filterKey]) ? landUseMap[filterKey].codes : null;
  return !habitatCodes || habitatCodes.indexOf(codeStr) !== -1;
}

function renderPracticeCards() {
  var container = document.getElementById("practice-selector");
  container.innerHTML = "";
  var rcs = getPrimaryRcMap();
  var secRcs = getSecondaryRcMap();
  var primaryCodes = (rcs && rcs[activePrimaryRc]) ? rcs[activePrimaryRc].codes : null;

  var count = 0;
  Object.values(PRACTICES)
    .sort(function (a, b) { return Number(a.code) - Number(b.code); })
    .forEach(function (practice) {
      var codeStr = String(practice.code);
      if (practice.primaryBiology === false) return;
      if (primaryCodes && primaryCodes.indexOf(codeStr) === -1) return;
      if (!isPracticeEligibleForLandUse(codeStr, activeHabitatFilter)) return;
      count++;

           var matchedSecondary = activeSecondaryRcs.filter(function (rcKey) {
        return secRcs[rcKey] && secRcs[rcKey].codes.indexOf(codeStr) !== -1;
      });

      var supMatches = [];
      if (activeSecondaryRcs.length > 0 && practice.supportingPractices) {
        var secLabels = activeSecondaryRcs.map(function (k) { return (secRcs[k] ? secRcs[k].label : k).toLowerCase(); });
        var seenSup = {};
        Object.keys(practice.supportingPractices).forEach(function (grp) {
          if (/Alternatives$/i.test(grp.trim())) return;
          (practice.supportingPractices[grp] || []).forEach(function (itemStr) {
            var cleanStr = String(itemStr).trim();
            var spaceIdx = cleanStr.indexOf(" ");
            var sCode = spaceIdx !== -1 ? cleanStr.slice(0, spaceIdx) : cleanStr;
            if (seenSup[sCode]) return;
            var sTitle = (typeof PRACTICE_CATALOG !== "undefined" && PRACTICE_CATALOG[sCode]) ? PRACTICE_CATALOG[sCode].name : (spaceIdx !== -1 ? cleanStr.slice(spaceIdx + 1).trim() : sCode);
            var hitsTier2 = false;
            var cppeObj = (typeof CPPE_DATA !== "undefined") ? CPPE_DATA[sCode] : null;
            if (cppeObj && Array.isArray(cppeObj.effects)) {
              for (var i = 0; i < cppeObj.effects.length; i++) {
                var ef = cppeObj.effects[i];
                if (Number(ef.score !== undefined ? ef.score : ef.rating) > 0) {
                  var cTxt = String(ef.concern || "").toLowerCase();
                  for (var j = 0; j < secLabels.length; j++) {
                    if (cTxt.indexOf(secLabels[j]) !== -1 || secLabels[j].indexOf(cTxt) !== -1) { hitsTier2 = true; break; }
                  }
                }
                if (hitsTier2) break;
              }
            }
            if (!hitsTier2 && typeof CAPP_DATA !== "undefined" && CAPP_DATA[sCode] && CAPP_DATA[sCode].narratives) {
              var nKeys = Object.keys(CAPP_DATA[sCode].narratives);
              for (var nk = 0; nk < nKeys.length && !hitsTier2; nk++) {
                var nConcerns = CAPP_DATA[sCode].narratives[nKeys[nk]].concerns || [];
                for (var ci = 0; ci < nConcerns.length && !hitsTier2; ci++) {
                  var rcRow = nConcerns[ci];
                  var rowTxt = (String(rcRow.concern || "") + " " + String(rcRow.component || "") + " " + String(rcRow.category || "")).toLowerCase();
                  var scs = rcRow.scores || {};
                  var maxSc = Math.max.apply(null, Object.keys(scs).map(function (lu) { return Number(scs[lu]) || 0; }).concat([0]));
                  if (maxSc > 0) {
                    for (var sIdx = 0; sIdx < secLabels.length; sIdx++) {
                      if (rowTxt.indexOf(secLabels[sIdx]) !== -1 || secLabels[sIdx].indexOf(String(rcRow.concern || "").toLowerCase()) !== -1) { hitsTier2 = true; break; }
                    }
                  }
                }
              }
            }
            if (hitsTier2) {
              seenSup[sCode] = true;
              supMatches.push("CPS " + sCode + " " + sTitle);
            }
          });
        });
      }

      var secBadgeHtml = matchedSecondary.length > 0
        ? '<div style="margin-top:6px; font-size:0.73rem; font-weight:700; color:#1d4ed8; background:#eff6ff; border:1px solid #bfdbfe; border-radius:4px; padding:2px 6px;">+ Addresses ' + matchedSecondary.length + ' Secondary RC' + (matchedSecondary.length > 1 ? 's' : '') + '</div>'
        : '';
      var supMatchHtml = supMatches.length > 0
        ? '<div title="' + supMatches.join(", ").replace(/"/g, "&quot;") + '" style="margin-top:4px; font-size:0.71rem; font-weight:600; color:#15803d; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:4px; padding:2px 6px; cursor:help;">+ ' + supMatches.length + ' supporting CPS treat Tier 2</div>'
        : '';
      var lifespanHtml = practice.lifespan
        ? '<div style="margin-top:auto; padding-top:8px; border-top:1px solid #e2e8f0; font-size:0.78rem; color:#475569; font-weight:600;">Practice Lifespan: ' + practice.lifespan + '</div>'
        : '';

      var card = document.createElement("div");
      card.className = "practice-card";
      card.style.display = "flex";
      card.style.flexDirection = "column";
      card.onclick = function () { startPractice(codeStr); };
      card.innerHTML =
        '<span class="practice-code">CPS ' + codeStr + '</span>' +
        '<h3>' + practice.name + '</h3>' +
        secBadgeHtml +
        supMatchHtml +
        lifespanHtml;
      container.appendChild(card);
    });

  if (count === 0) {
    container.innerHTML = '<div class="node-stop" style="grid-column:1/-1;"><strong>No Practices Match This Combination:</strong> Try resetting Tier 3 to <em>All Active CPS</em> or selecting a broader Primary Resource Concern.</div>';
  }
}

function startPractice(code) {
  var codeStr = String(code);
  var practice = PRACTICES[codeStr];
  if (!practice) return;

  currentPracticeCode = codeStr;
  stepHistory = [];
  currentNodeId = practice.startNode;
  selectedSupportingCodes = [];
  selectedSupportingScenarios = {};
  activeSupportingPickerCode = null;
  showPlanSummaryView = false;

  var filterBar = document.getElementById("habitat-filter-bar");
  if (filterBar) filterBar.classList.add("hidden");

  document.getElementById("practice-selector").classList.add("hidden");
  document.getElementById("flow-container").classList.remove("hidden");

  var drawerDetails = document.querySelector("details.capp-drawer");
  if (drawerDetails) drawerDetails.open = false;


  // Sync CAPP Drawer to the Tier 3 Land Use Filter automatically
  var syncedLandUse = resolveCappLandUseFromFilter();
  renderCappDrawer(code, syncedLandUse, null);


  var rcs = getPrimaryRcMap();
  var secRcs = getSecondaryRcMap();
  var landUseMap = getLandUseDesignations();

  var primaryLabel = (activePrimaryRc !== "ALL" && rcs[activePrimaryRc])
    ? rcs[activePrimaryRc].label
    : "All Animal Habitat Concerns (Unfiltered)";

  var secondaryLabels = activeSecondaryRcs.map(function (k) {
    return secRcs[k] ? secRcs[k].label : k;
  });

  var landUseLabel = (activeHabitatFilter !== "ALL" && landUseMap && landUseMap[activeHabitatFilter])
    ? landUseMap[activeHabitatFilter].label
    : "All NRCS Land Uses (Unfiltered)";

  // 1. Practice Title & Source Bar
  var headerBarHtml =
    '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:baseline; gap:8px; padding-bottom:10px; border-bottom:2px solid #e2e8f0;">' +
      '<div style="font-size:1.25rem; font-weight:800; color:#14532d; letter-spacing:-0.01em;">CPS ' + practice.code + ' &mdash; ' + practice.name + '</div>' +
      '<div style="font-size:0.78rem; font-weight:600; color:#475569; background:#f1f5f9; padding:3px 9px; border-radius:999px;">' + practice.source + '</div>' +
    '</div>';

  // 2. 3-Column Client Planning Context Grid
  var secContentHtml = secondaryLabels.length > 0
    ? secondaryLabels.map(function (lbl) {
        return '<span style="display:inline-block; background:#dbeafe; color:#1e3a8a; font-size:0.75rem; font-weight:700; padding:2px 7px; border-radius:4px; margin:2px 4px 2px 0;">' + lbl + '</span>';
      }).join("")
    : '<span style="font-size:0.80rem; color:#64748b; font-style:italic;">None selected</span>';

    var triageGridHtml =
    '<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; margin-top:10px;">' +
      '<div style="background:#f0fdf4; border:1px solid #bbf7d0; border-left:4px solid #15803d; border-radius:6px; padding:8px 10px;">' +
        '<div style="font-size:0.78rem; font-weight:800; color:#166534; text-transform:uppercase; letter-spacing:0.03em; margin-bottom:4px;">Primary Resource Concern</div>' +
        '<div style="font-size:0.83rem; font-weight:400; color:#14532d; line-height:1.3;">' + primaryLabel + '</div>' +
      '</div>' +
      '<div style="background:#eff6ff; border:1px solid #bfdbfe; border-left:4px solid #1d4ed8; border-radius:6px; padding:8px 10px;">' +
        '<div style="font-size:0.78rem; font-weight:800; color:#1e40af; text-transform:uppercase; letter-spacing:0.03em; margin-bottom:4px;">Secondary Resource Concern(s)</div>' +
        '<div style="font-weight:400; line-height:1.3;">' + secContentHtml + '</div>' +
      '</div>' +
      '<div style="background:#f8fafc; border:1px solid #cbd5e1; border-left:4px solid #475569; border-radius:6px; padding:8px 10px;">' +
        '<div style="font-size:0.78rem; font-weight:800; color:#334155; text-transform:uppercase; letter-spacing:0.03em; margin-bottom:4px;">Selected NRCS Land Use</div>' +
        '<div style="font-size:0.83rem; font-weight:400; color:#0f172a; line-height:1.3;">' + landUseLabel + '</div>' +
      '</div>' +
    '</div>';

  // 3. Non-Selectable Alternative Practices Note
  var altBannerHtml = "";
  if (practice.supportingPractices) {
    var altKeys = Object.keys(practice.supportingPractices).filter(function (g) {
      return /Alternatives$/i.test(g.trim());
    });
    if (altKeys.length > 0) {
      var altBadges = altKeys.map(function (g) {
        var pills = practice.supportingPractices[g].map(function (p) {
          return '<span style="display:inline-block; background:#ffffff; border:1px dashed #94a3b8; border-radius:4px; padding:2px 8px; margin:2px 5px 2px 0; font-size:0.76rem; font-weight:600; color:#475569; cursor:default; user-select:none;">' + p + '</span>';
        }).join("");
        return '<div style="margin-top:4px;"><span style="font-size:0.75rem; font-weight:700; color:#78350f;">' + g + ': </span>' + pills + '</div>';
      }).join("");

            altBannerHtml =
        '<details class="alt-practices-drawer" style="margin-top:10px; padding:8px 11px; background:#fffbeb; border:1px solid #fde68a; border-left:4px solid #d97706; border-radius:6px;">' +
          '<summary style="cursor:pointer; font-size:0.78rem; font-weight:800; color:#92400e; text-transform:uppercase; letter-spacing:0.03em; user-select:none;">' +
            '&#8505;&#65039; Alternative Practices to Consider (Click to Expand)' +
          '</summary>' +
          '<div style="margin-top:6px; padding-top:6px; border-top:1px dashed #fcd34d;">' +
            '<div style="font-size:0.72rem; font-style:italic; color:#92400e; margin-bottom:4px;">Reference note only (not selectable here &mdash; use &ldquo;&larr; All Practices&rdquo; to switch)</div>' +
            altBadges +
          '</div>' +
        '</details>';
    }
  }

  var bannerEl = document.getElementById("flow-practice-banner") || document.getElementById("practice-header");
  if (bannerEl) {
    bannerEl.innerHTML = headerBarHtml + triageGridHtml + altBannerHtml;
  }
  renderNode();
}

function resolveEffectiveScenario(scenId) {
  if (!scenId) return null;
  var idStr = String(scenId);
  if (typeof PAYMENT_SCHEDULES === "undefined" || !PAYMENT_SCHEDULES.scenarios) {
    return null;
  }
  var base = PAYMENT_SCHEDULES.scenarios[idStr];
  if (!base) return null;

  var effective = Object.assign({}, base);

  if (typeof activeStateCode !== "undefined" && activeStateCode && activeStateCode !== "NATIONAL" &&
      typeof STATE_RATE_OVERRIDES !== "undefined" && STATE_RATE_OVERRIDES[activeStateCode]) {
    var st = STATE_RATE_OVERRIDES[activeStateCode];
    if (st.disabledScenarios && st.disabledScenarios.indexOf(idStr) !== -1) {
      return null;
    }
       if (st.scenarios && st.scenarios[idStr]) {
      effective = Object.assign(effective, st.scenarios[idStr]);
    }
  }
  return effective;
}

function formatScenarioDisplayLabel(sData) {
  if (!sData) return "";
  var prefix = sData.scenarioNum ? ("Scenario " + sData.scenarioNum + " \u2014 ") : "";
  var costPart = "";
  if (typeof sData.unitRate === "number" && !isNaN(sData.unitRate)) {
    var rateStr = formatCurrencyAmount(sData.unitRate) + "/" + (sData.unit || "unit");
    if (typeof sData.typicalUnits === "number" && typeof sData.typicalTotal === "number") {
      var typQty = sData.typicalUnits.toLocaleString("en-US");
      var typTot = formatCurrencyAmount(sData.typicalTotal);
      costPart = " (" + rateStr + " | Typ. " + typQty + " " + (sData.unit || "") + " = " + typTot + ")";
    } else {
      costPart = " (" + rateStr + ")";
    }
  }
  return prefix + sData.name + costPart;
}

function getScenariosForPractice(code) {
  var codeStr = String(code);
  var list = [];
  if (typeof PAYMENT_SCHEDULES !== "undefined" && PAYMENT_SCHEDULES.scenarios) {
    Object.keys(PAYMENT_SCHEDULES.scenarios).forEach(function (scenId) {
      var raw = PAYMENT_SCHEDULES.scenarios[scenId];
      if (!raw || String(raw.practice) !== codeStr) return;
      var resolved = resolveEffectiveScenario(scenId);
      if (resolved) {
        list.push({ id: scenId, data: resolved });
      }
    });
  }
  return list;
}

function getSupportingTriggerHints(primaryCode, primaryScenId) {
  var hints = {};
  var pCode = String(primaryCode);
  var sId = String(primaryScenId || "");

  if (pCode === "390" || pCode === "391") {
    hints["382"] = "Recommended if livestock have corridor access";
    hints["315"] = "Recommended for site prep / weed suppression";
    hints["614"] = "Recommended when excluding livestock from stream";
    if (pCode === "391") hints["490"] = "Recommended for woody site preparation";
    if (sId === "391_5") hints["315"] = "Priority companion around caged stems";
  } else if (pCode === "395") {
    hints["580"] = "Recommended where bank erosion threatens instream work";
    hints["390"] = "Recommended to stabilize disturbed riparian corridor";
    hints["382"] = "Recommended where livestock access channel";
  } else if (pCode === "396") {
    hints["342"] = "Recommended to stabilize disturbed approaches/banks";
    hints["580"] = "Recommended for abutment/bank protection";
  } else if (pCode === "397") {
    hints["587"] = "Required: water control structures not in 397 earthwork";
    hints["342"] = "Required: embankment seeding not in 397 earthwork";
  } else if (pCode === "398") {
    hints["587"] = "Recommended for inlet/outlet flow control";
    hints["533"] = "Recommended where gravity water supply is unavailable";
    hints["634"] = "Recommended for off-site solids/effluent transfer";
  } else if (pCode === "399") {
    if (sId === "399_2") hints["342"] = "Recommended if excavated spoil is placed on upland banks";
  } else if (pCode === "400") {
    hints["472"] = "Recommended for estuary navigational delineation";
  } else if (pCode === "578") {
    hints["382"] = "Recommended to funnel livestock onto crossing";
    hints["561"] = "Recommended for heavy-use crossing approaches";
    hints["614"] = "Recommended to reduce stream loafing (CPPE -2 pathogens)";
  } else if (pCode === "614") {
    hints["516"] = "Recommended for pressurized pipeline delivery";
    hints["561"] = "Recommended around permanent troughs";
    hints["649"] = "Recommended: wildlife escape ramp";
    } else if (pCode === "420" || pCode === "643" || pCode === "647") {
    hints["315"] = "Recommended for site prep / invasive control";
    hints["338"] = "Recommended where fire-adapted disturbance applies";
    if (pCode === "643") {
      hints["420"] = "Priority: 643 covers micro-topography/earthwork only, not native seeding";
      hints["612"] = "Recommended if restoring woody savanna/woodland structure";
      hints["327"] = "Upland erosion/buffer margins only (not core rare-community seeding)";
    }
  } else if (pCode === "646" || pCode === "657" || pCode === "658" || pCode === "659") {
    hints["587"] = "Recommended for water-level manipulation";
    hints["356"] = "Recommended where embankment/dike containment is needed";
    hints["382"] = "Recommended where livestock have wetland access";
    if (pCode !== "646") {
      hints["420"] = "Recommended for high-diversity native wet-meadow/emergent seeding";
      hints["327"] = "Upland buffer/erosion margins only (not wetland core seeding)";
    }
  }
  return hints;
}

function toggleSupportingPractice(code) {
  var codeStr = String(code);
  var idx = selectedSupportingCodes.indexOf(codeStr);
  if (idx === -1) {
    selectedSupportingCodes.push(codeStr);
    activeSupportingPickerCode = codeStr;
  } else {
    selectedSupportingCodes.splice(idx, 1);
    delete selectedSupportingScenarios[codeStr];
    if (activeSupportingPickerCode === codeStr) {
      activeSupportingPickerCode = null;
    }
  }
  renderCappDrawer(currentPracticeCode, currentCappState.landUse, currentCappState.narrativeCode);
  renderNode();
}

function openSupportingPicker(code) {
  activeSupportingPickerCode = String(code);
  showPlanSummaryView = false;
  renderNode();
}

function closeSupportingPicker() {
  activeSupportingPickerCode = null;
  renderNode();
}

function selectSupportingScenario(code, scenId) {
  var codeStr = String(code);
  if (selectedSupportingCodes.indexOf(codeStr) === -1) {
    selectedSupportingCodes.push(codeStr);
  }
  selectedSupportingScenarios[codeStr] = scenId ? String(scenId) : "CATALOG_ONLY";
  activeSupportingPickerCode = null;
  renderCappDrawer(currentPracticeCode, currentCappState.landUse, currentCappState.narrativeCode);
  renderNode();
}

function openPlanSummary() {
  showPlanSummaryView = true;
  activeSupportingPickerCode = null;
  renderNode();
}

function closePlanSummary() {
  showPlanSummaryView = false;
  renderNode();
}

function buildPlanSummaryPlainText(practice, primaryScen) {
  var rcs = getPrimaryRcMap();
  var secRcs = getSecondaryRcMap();
  var landUseMap = getLandUseDesignations();
  var lines = [];

  lines.push("NRCS CONSERVATION PRACTICE & SCENARIO SUMMARY");
  lines.push("State Profile: " + (typeof getActiveStateName === "function" ? getActiveStateName() : "National Baseline"));
  lines.push("Primary Resource Concern: " + ((rcs && rcs[activePrimaryRc]) ? rcs[activePrimaryRc].label : activePrimaryRc));

  var secLabels = (activeSecondaryRcs || []).map(function (k) {
    return (secRcs && secRcs[k]) ? secRcs[k].label : k;
  });
  lines.push("Secondary Resource Concerns: " + (secLabels.length > 0 ? secLabels.join("; ") : "None selected"));

  var luLabel = (activeHabitatFilter && activeHabitatFilter !== "ALL")
    ? ((landUseMap && landUseMap[activeHabitatFilter]) ? landUseMap[activeHabitatFilter].label : activeHabitatFilter)
    : "All Applicable Land Uses";
  lines.push("Land Use Designation: " + luLabel);
  lines.push("");

  lines.push("PRIMARY PRACTICE");
  var leads = (Array.isArray(practice.leadDisciplines) && practice.leadDisciplines.length > 0)
    ? " | Lead/Co-Leads: " + practice.leadDisciplines.join(" & ")
    : "";
  lines.push("- CPS " + practice.code + " " + practice.name + " (Lifespan: " + (practice.lifespan || "See CPS") + leads + ")");
  if (primaryScen) {
    lines.push("  Selected Scenario: " + primaryScen.name + " (" + primaryScen.unit + ")");
    if (primaryScen.criteria) lines.push("  Required Criteria & Specs: " + primaryScen.criteria);
    if (primaryScen.om) lines.push("  Operation & Maintenance (O&M): " + primaryScen.om);
  }
  lines.push("");

  lines.push("SUPPORTING & FACILITATING PRACTICES (" + selectedSupportingCodes.length + ")");
  if (selectedSupportingCodes.length === 0) {
    lines.push("- None selected");
  } else {
    selectedSupportingCodes.forEach(function (supCode) {
      var meta = (typeof PRACTICE_CATALOG !== "undefined" && PRACTICE_CATALOG[supCode]) ? PRACTICE_CATALOG[supCode] : {};
      lines.push("- CPS " + supCode + " " + (meta.name || "") + " (Lifespan: " + (meta.lifespan || "See CPS") + ")");
      var chosenId = selectedSupportingScenarios[supCode];
      if (chosenId && chosenId !== "CATALOG_ONLY") {
        var sData = resolveEffectiveScenario(chosenId);
  if (sData) {
    lines.push("  Selected Scenario: " + formatScenarioDisplayLabel(sData) + " (" + sData.unit + ")");
       if (sData.pairedWith) {
       var pData = resolveEffectiveScenario(sData.pairedWith);
       if (pData) {
       lines.push("  Bundled Companion: " + formatScenarioDisplayLabel(pData) + " (" + pData.unit + ")");
            }
          }

          if (sData.criteria) lines.push("  Required Criteria & Specs: " + sData.criteria);
          if (sData.om) lines.push("  Operation & Maintenance (O&M): " + sData.om);
        }
      } else {
        lines.push("  Scenario: Standard practice included (Default unit: " + (meta.units || "see CPS") + ")");
      }
    });
  }
  return lines.join("\n");
}

var CAPP_GATE_INTENTS = {
  // 390 - Riparian Herbaceous Cover
  "390_00N": "Establish a narrow stiff-stemmed grass/forb strip between cropland and a forest buffer or stream to slow water and trap nutrients.",
  "390_01N": "Establish a wide, diverse warm- and cool-season grass/forb transition zone specifically designed for wildlife food, cover, and thermal refuge.",
  "390_02N": "Increase the width of an existing riparian herbaceous cover to improve resource concern efficacy (Standard Width Expansion).",
  "390_03N": "Increase the width of an existing riparian herbaceous cover to improve resource concern efficacy (Extended Width Expansion).",

  // 395 - Stream Habitat Improvement and Management
  "395_00N": "Improve floodplain and riparian corridor habitat through structural, vegetative, or management treatments.",
  "395_01N": "Improve instream aquatic habitat complexity and cover through structural or management treatments.",

  // 396, 398, 399, 400 - Single-Narrative Aquatic Practices
  "396_00N": "Modify or remove physical or hydraulic barriers to restore passage for native aquatic organisms.",
  "398_00N": "Manage a continuous-flow channel, raceway, or tank to maintain suitable temperature and water quality for aquatic production.",
  "399_00N": "Manage water quality, depth/structure, and aquatic conditions to provide favorable habitat in an existing pond.",
  "400_00N": "Deploy or manage bivalve aquaculture gear and remove biofouling organisms or waste while minimizing environmental risk.",

  // 420 - Wildlife Habitat Planting
  "420_00N": "Establish new herbaceous or shrub plantings where habitat evaluation shows a benefit in altering current vegetative conditions.",
  "420_01N": "Augment existing wildlife habitat by inter-planting herbaceous vegetation or shrubs to increase species diversity, richness, and structure.",

  // 422 - Hedgerow Planting
  "422_00N": "Establish a linear woody planting to provide food, cover, travel corridors, pollinator forage, or stream shading.",
  "422_01N": "Establish a linear mounded grass/woody Beetle Bank to provide overwintering habitat for predatory and beneficial insects.",
  "422_02N": "Establish a linear woody or tall-grass screen to intercept drift and residues from an adjacent agricultural operation.",

  // 643 - Restoration of Rare or Declining Natural Communities
  "643_00N": "Reestablish abiotic and biotic conditions for rare or declining native plant/animal communities where annual management alone is insufficient.",
  "643_01N": "Restore degraded streams and floodplains using low-tech process-based structures (BDAs, stick-and-stone structures) to restart natural processes.",
  "643_02N": "Restore a non-harvest subtidal oyster reef on shallow subaqueous soils.",

  // 645 - Wildlife Habitat Management
  "645_00N": "Enable wildlife movement or provide food and cover to meet minimum wildlife habitat planning criteria.",
  "645_01N": "Exceed minimum wildlife habitat planning criteria where the wildlife habitat evaluation score already meets baseline criteria.",

  // 646 - Shallow Water Development and Management
  "646_00N": "Impound, regulate, or flood lands to create shallow-water foraging and refuge habitat for waterbirds, amphibians, reptiles, or native fish.",

  // 647 - Early Successional Habitat Development-Management
  "647_00N": "Manipulate plant succession to develop and maintain early successional habitat for target wildlife or natural communities.",

  // 649 - Structures for Wildlife
  "649_00N": "Install or modify artificial structures to replace a missing or deficient loafing, escape, nesting, roosting, perching, or basking feature.",

  // 657 - Wetland Restoration
  "657_00N": "Restore abiotic hydrology and soil factors on a former or degraded wetland where hydrology or soils were altered.",
  "657_01N": "Restore wetland hydrology specifically on previously drained temperate or boreal histosols (organic/peat soils).",

  // 658 - Wetland Creation
  "658_00N": "Establish wetland hydrology, hydrophytic vegetation, and wetland functions on a historically non-wetland site.",

  // 659 - Wetland Enhancement
  "659_00N": "Augment wetland functions beyond original natural conditions on a former, degraded, or functioning wetland to elevate specific capacities."
};

function getCappGatePillText(practiceCode, cCode, fullTitle) {
  var key = String(practiceCode) + "_" + String(cCode);
  if (CAPP_GATE_INTENTS[key]) return CAPP_GATE_INTENTS[key];
  if (!fullTitle) return "";
  var clean = String(fullTitle).replace(/\s+/g, " ").trim();
  var firstSentence = clean.split(/\.\s+/)[0];
  return firstSentence.endsWith(".") ? firstSentence : (firstSentence + ".");
}

function getNodePromptText(node) {
  if (!node) return "";
  return node.question || node.text || node.title || "";
}


function renderNode() {
  var yellowDiamondHtml = '<span style="display:inline-block; width:9px; height:9px; background:#f59e0b; border:1px solid #dc2626; transform:rotate(45deg); margin:0 5px 1px 1px; vertical-align:middle;"></span>';
  var practice = PRACTICES[currentPracticeCode];
  var node = practice.nodes[currentNodeId];
  var historyEl = document.getElementById("flow-history");
  var questionEl = document.getElementById("current-question");

     if (historyEl) {
    historyEl.innerHTML = "";
    stepHistory.forEach(function (step) {
      var t = String(step.nodeType || "").toLowerCase();
      var c = String(step.gateColor || "").toLowerCase();
      var titleLower = String(step.title || "").toLowerCase();
      var icon = "◆";
      var iconSize = "1.2rem";

      if (c === "yellow" || t.indexOf("capp") !== -1 || titleLower.indexOf("capp") !== -1) {
        icon = yellowDiamondHtml;
        iconSize = "0.95rem";
      } else if (c === "blue" || t.indexOf("scen") !== -1 || t.indexOf("pay") !== -1 || (t === "gate" && c !== "black" && titleLower.indexOf("pre-condition") === -1)) {
        icon = "🔷";
        iconSize = "0.95rem";
      }

      var titlePrefix = step.title
        ? '<strong style="color:#1e293b;">' + step.title + ':</strong> '
        : '';

      var crumb = document.createElement("div");
      crumb.className = "history-step";
      crumb.innerHTML =
        '<span class="history-symbol" style="display:inline-block; width:1.3em; text-align:center; font-size:' + iconSize + '; line-height:1; vertical-align:-1px; margin-right:4px;">' + icon + '</span>' +
        titlePrefix +
        '<span class="q">' + step.question + '</span> &rarr; <span class="a">' + step.answer + '</span>';
      historyEl.appendChild(crumb);
    });
  }

  if (!questionEl) return;
  questionEl.innerHTML = "";

  // Render active flowchart node
  var wrapper = document.createElement("div");
  wrapper.className = "flow-node";

  if (node.type === "stop") {
    var recAction = node.action || node.altPractice || "";
    wrapper.innerHTML =
      '<div class="node-stop">' +
        '<h3>🛑 ' + node.title + '</h3>' +
        '<p>' + (node.text || "") + '</p>' +
        (recAction ? '<p><strong>Recommended Alternative / Action:</strong> ' + recAction + '</p>' : '') +
      '</div>';
   } else if (node.type === "result") {
    var activeCappLabel = node.capp || (currentCappState.narrativeCode ? (currentCappState.narrativeCode + " (Selected in Flowchart)") : practice.cappCode);
    var primaryScenObj = node.scenarioId ? resolveEffectiveScenario(node.scenarioId) : null;
    var primaryTitle = node.title || (primaryScenObj ? primaryScenObj.name : "Approved Scenario");
    var primaryUnit = (primaryScenObj && primaryScenObj.unit) ? primaryScenObj.unit : (practice.units || "see CPS");
    var primaryCriteria = node.criteria || (primaryScenObj ? primaryScenObj.criteria : "");
    var primaryOm = node.om || (primaryScenObj ? primaryScenObj.om : "");

       // SUB-VIEW A: Conservation Plan Summary
    if (showPlanSummaryView) {
      var rcs = getPrimaryRcMap();
      var secRcs = getSecondaryRcMap();
      var landUseMap = getLandUseDesignations();
      var primaryRcObj = (rcs && rcs[activePrimaryRc]) ? rcs[activePrimaryRc] : null;
      var luLabel = (activeHabitatFilter && activeHabitatFilter !== "ALL")
        ? ((landUseMap && landUseMap[activeHabitatFilter]) ? landUseMap[activeHabitatFilter].label : activeHabitatFilter)
        : "All Applicable Land Uses";

      var secRcHtml = (activeSecondaryRcs && activeSecondaryRcs.length > 0)
        ? activeSecondaryRcs.map(function (k) {
            var lbl = (secRcs && secRcs[k]) ? secRcs[k].label : k;
            return '<span style="display:inline-block; background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; border-radius:999px; padding:2px 9px; font-size:0.76rem; font-weight:700; margin:2px 4px 2px 0;">' + lbl + '</span>';
          }).join("")
        : '<span style="font-size:0.82rem; color:#64748b;">None selected</span>';

      var supRowsHtml = "";
      if (selectedSupportingCodes.length === 0) {
        supRowsHtml = '<div style="font-size:0.84rem; color:#64748b; padding:6px 0;">No supporting or facilitating practices selected.</div>';
      } else {
        supRowsHtml = selectedSupportingCodes.map(function (supCode) {
          var m = (typeof PRACTICE_CATALOG !== "undefined" && PRACTICE_CATALOG[supCode]) ? PRACTICE_CATALOG[supCode] : {};
          var chosenId = selectedSupportingScenarios[supCode];
          var sData = (chosenId && chosenId !== "CATALOG_ONLY") ? resolveEffectiveScenario(chosenId) : null;
          var pData = (sData && sData.pairedWith) ? resolveEffectiveScenario(sData.pairedWith) : null;

      var scenBlock = sData
        ? '<div style="margin-top:6px; font-size:0.88rem; color:#14532d; font-weight:700;">Selected Scenario: ' + formatScenarioDisplayLabel(sData) + ' <span style="font-weight:600; color:#475569;">(' + sData.unit + ')</span></div>' +
          (pData ? '<div style="margin-top:3px; font-size:0.8rem; color:#1d4ed8; font-weight:600;">+ Bundled Companion: ' + formatScenarioDisplayLabel(pData) + ' (' + pData.unit + ')</div>' : '') +
          (sData.criteria ? '<div style="margin-top:5px; font-size:0.8rem; color:#334155;"><strong>Required Criteria &amp; Specs:</strong> ' + sData.criteria + '</div>' : '') +
          (sData.om ? '<div style="margin-top:4px; font-size:0.8rem; color:#334155;"><strong>Operation &amp; Maintenance (O&amp;M):</strong> ' + sData.om + '</div>' : '')
            : '<div style="margin-top:4px; font-size:0.82rem; color:#475569;">Standard practice included (Default unit: ' + (m.units || 'see CPS') + ')</div>';

          return '<div style="padding:10px 12px; border:1px solid #cbd5e1; border-radius:6px; background:#ffffff; margin-bottom:8px;">' +
            '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:6px;">' +
              '<div style="font-weight:800; color:#0f172a; font-size:0.92rem;">CPS ' + supCode + ' &mdash; ' + (m.name || '') + '</div>' +
              '<button type="button" class="btn-secondary" style="padding:3px 8px; font-size:0.74rem;" onclick="openSupportingPicker(\'' + supCode + '\')">Change Scenario</button>' +
            '</div>' +
            '<div style="font-size:0.76rem; color:#475569; margin-top:2px;">' + (m.cpsRevision || ('CPS ' + supCode)) + ' &bull; Lifespan: ' + (m.lifespan || 'See CPS') + '</div>' +
            scenBlock +
          '</div>';
        }).join("");
      }

      var stateTitle = (typeof getActiveStateName === "function") ? getActiveStateName() : (activeStateCode || "National Baseline");

      wrapper.innerHTML =
        '<div style="background:#f8fafc; border:2px solid #15803d; border-radius:10px; padding:18px 20px;">' +
          '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding-bottom:10px; border-bottom:2px solid #cbd5e1;">' +
            '<div>' +
              '<div style="font-size:0.75rem; font-weight:800; text-transform:uppercase; letter-spacing:0.04em; color:#15803d;">Conservation Plan Summary</div>' +
              '<div style="font-size:1.12rem; font-weight:800; color:#0f172a;">Planner Selection Record (' + stateTitle + ')</div>' +
            '</div>' +
            '<div style="display:flex; gap:8px;">' +
              '<button type="button" id="copy-plan-summary-btn" class="btn-primary" style="padding:7px 12px; font-size:0.82rem;">Copy Summary Text</button>' +
              '<button type="button" class="btn-secondary" style="padding:7px 12px; font-size:0.82rem;" onclick="closePlanSummary()">&larr; Edit Selections</button>' +
            '</div>' +
          '</div>' +

          '<div style="margin-top:12px; padding:12px 14px; background:#ffffff; border:1px solid #cbd5e1; border-radius:8px;">' +
            '<div style="font-size:0.78rem; font-weight:800; text-transform:uppercase; color:#334155; margin-bottom:6px;">1. Resource Concerns &amp; Land Use</div>' +
            '<div style="font-size:0.86rem; color:#0f172a; margin-bottom:4px;"><strong>Primary RC:</strong> ' + (primaryRcObj ? primaryRcObj.label : activePrimaryRc) + '</div>' +
            '<div style="font-size:0.86rem; color:#0f172a; margin-bottom:6px;"><strong>Land Use:</strong> ' + luLabel + '</div>' +
            '<div style="font-size:0.82rem; color:#334155;"><strong>Secondary RCs:</strong> ' + secRcHtml + '</div>' +
          '</div>' +

          '<div style="margin-top:12px; padding:12px 14px; background:#f0fdf4; border:1px solid #86efac; border-radius:8px;">' +
            '<div style="font-size:0.78rem; font-weight:800; text-transform:uppercase; color:#166534; margin-bottom:6px;">2. Primary Conservation Practice</div>' +
            '<div style="font-weight:800; font-size:0.96rem; color:#14532d;">CPS ' + practice.code + ' &mdash; ' + practice.name + '</div>' +
            '<div style="font-size:0.78rem; color:#166534; margin-top:2px;">CAPP: ' + activeCappLabel + ' &bull; Lifespan: ' + (practice.lifespan || 'See CPS') + ((practice.leadDisciplines && practice.leadDisciplines.length) ? ' &bull; Lead/Co-Leads: ' + practice.leadDisciplines.join(' &amp; ') : '') + '</div>' +
            '<div style="margin-top:6px; font-size:0.88rem; font-weight:700; color:#0f172a;">Selected Scenario: ' + primaryTitle + ' <span style="color:#475569; font-weight:600;">(' + primaryUnit + ')</span></div>' +
            (primaryCriteria ? '<div style="margin-top:5px; font-size:0.8rem; color:#334155;"><strong>Required Criteria &amp; Specs:</strong> ' + primaryCriteria + '</div>' : '') +
            (primaryOm ? '<div style="margin-top:4px; font-size:0.8rem; color:#334155;"><strong>Operation &amp; Maintenance (O&amp;M):</strong> ' + primaryOm + '</div>' : '') +
          '</div>' +

          '<div style="margin-top:12px; padding:12px 14px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px;">' +
            '<div style="font-size:0.78rem; font-weight:800; text-transform:uppercase; color:#334155; margin-bottom:8px;">3. Supporting &amp; Facilitating Practices (' + selectedSupportingCodes.length + ')</div>' +
            supRowsHtml +
          '</div>' +
        '</div>';

      setTimeout(function () {
        var copyBtn = document.getElementById("copy-plan-summary-btn");
        if (copyBtn) {
          copyBtn.onclick = function () {
            var summaryForCopy = { name: primaryTitle, unit: primaryUnit, criteria: primaryCriteria, om: primaryOm };
            var txt = buildPlanSummaryPlainText(practice, summaryForCopy);
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(txt).then(function () {
                copyBtn.textContent = "Copied!";
                setTimeout(function () { copyBtn.textContent = "Copy Summary Text"; }, 1800);
              });
            }
          };
        }
      }, 0);

       // SUB-VIEW B: Fast Scenario Picker for a Selected Supporting Practice
    } else if (activeSupportingPickerCode) {
      var supCode = activeSupportingPickerCode;
      var supMeta = (typeof PRACTICE_CATALOG !== "undefined" && PRACTICE_CATALOG[supCode]) ? PRACTICE_CATALOG[supCode] : {};
      var supScenarios = getScenariosForPractice(supCode);
      var currentSupChoice = selectedSupportingScenarios[supCode] || "";

      var pickerCardsHtml = "";
      if (supScenarios.length > 0) {
        pickerCardsHtml = supScenarios.map(function (item) {
          var s = item.data;
          var isPicked = currentSupChoice === item.id;
          var pairedObj = s.pairedWith ? resolveEffectiveScenario(s.pairedWith) : null;
          var pairedBadge = pairedObj
            ? '<div style="margin-top:4px; font-size:0.78rem; color:#1d4ed8; font-weight:700;">Auto-bundles with: ' + formatScenarioDisplayLabel(pairedObj) + ' (' + pairedObj.unit + ')</div>'
            : '';
          return '<div style="padding:11px 13px; margin-bottom:8px; border-radius:7px; border:' + (isPicked ? '2px solid #15803d; background:#f0fdf4;' : '1px solid #cbd5e1; background:#ffffff;') + '">' +
            '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">' +
              '<div style="font-weight:800; color:#0f172a; font-size:0.9rem;">' + formatScenarioDisplayLabel(s) + ' <span style="font-weight:600; color:#475569;">[' + s.unit + ']</span></div>' +

              '<button type="button" class="btn-primary" style="padding:5px 11px; font-size:0.8rem;" onclick="selectSupportingScenario(\'' + supCode + '\', \'' + item.id + '\')">' + (isPicked ? 'Selected &check;' : 'Select Scenario') + '</button>' +
            '</div>' +
            (s.criteria ? '<div style="margin-top:4px; font-size:0.81rem; color:#334155;">' + s.criteria + '</div>' : '') +
            pairedBadge +
          '</div>';
        }).join("");
      } else {
        pickerCardsHtml = '<div style="padding:12px 14px; background:#ffffff; border:1px solid #cbd5e1; border-radius:7px;">' +
          '<div style="font-size:0.86rem; color:#334155; margin-bottom:8px;">Scenario table for <strong>CPS ' + supCode + '</strong> will load in the next phase. You can still include the standard in your Plan Summary now (Default unit: <strong>' + (supMeta.units || 'see CPS') + '</strong>, Lifespan: <strong>' + (supMeta.lifespan || 'see CPS') + '</strong>).</div>' +
          '<button type="button" class="btn-primary" style="padding:6px 12px; font-size:0.82rem;" onclick="selectSupportingScenario(\'' + supCode + '\', \'CATALOG_ONLY\')">Include CPS ' + supCode + ' in Plan Summary</button>' +
        '</div>';
      }

      wrapper.innerHTML = '<div style="background:#f8fafc; border:2px solid #1d4ed8; border-radius:10px; padding:16px 18px;">' +
        '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding-bottom:10px; border-bottom:1px solid #cbd5e1; margin-bottom:12px;">' +
          '<div>' +
            '<div style="font-size:0.74rem; font-weight:800; text-transform:uppercase; color:#1d4ed8;">Supporting Practice Scenario Picker</div>' +
            '<div style="font-size:1.08rem; font-weight:800; color:#0f172a;">CPS ' + supCode + ' &mdash; ' + (supMeta.name || '') + '</div>' +
            '<div style="font-size:0.78rem; color:#475569;">' + (supMeta.cpsRevision || '') + ' &bull; Lifespan: ' + (supMeta.lifespan || 'See CPS') + ((supMeta.leadDisciplines && supMeta.leadDisciplines.length) ? ' &bull; Lead: ' + supMeta.leadDisciplines.join(' &amp; ') : '') + '</div>' +
          '</div>' +
          '<button type="button" class="btn-secondary" style="padding:6px 11px; font-size:0.8rem;" onclick="closeSupportingPicker()">&larr; Back to Primary Result</button>' +
        '</div>' +
        pickerCardsHtml +
      '</div>';

// PRIMARY VIEW: Green Node + Interactive Supporting Practice Checklist
    } else {
      var supportHtml = "";
      var hasSecondaryRcs = Array.isArray(activeSecondaryRcs) && activeSecondaryRcs.length > 0;
      var secRcMap = getSecondaryRcMap();
      var secRcLabels = hasSecondaryRcs
        ? activeSecondaryRcs.map(function (k) { return ((secRcMap && secRcMap[k]) ? secRcMap[k].label : k).toLowerCase(); })
        : [];

      function supportsSelectedSecondaryRc(supCode) {
        if (!hasSecondaryRcs) return true;
        if (selectedSupportingCodes.indexOf(supCode) !== -1) return true;
        var cppeObj = (typeof CPPE_DATA !== "undefined") ? CPPE_DATA[supCode] : null;
        if (cppeObj && Array.isArray(cppeObj.effects)) {
          for (var i = 0; i < cppeObj.effects.length; i++) {
            var ef = cppeObj.effects[i];
            var efScore = Number(ef.score !== undefined ? ef.score : ef.rating);
            if (efScore > 0) {
              var cText = String(ef.concern || "").toLowerCase();
              for (var j = 0; j < secRcLabels.length; j++) {
                if (cText.indexOf(secRcLabels[j]) !== -1 || secRcLabels[j].indexOf(cText) !== -1) return true;
              }
            }
          }
        }
        var cappObj = (typeof CAPP_DATA !== "undefined") ? CAPP_DATA[supCode] : null;
        if (cappObj && cappObj.narratives) {
          var nKeys = Object.keys(cappObj.narratives);
          for (var nk = 0; nk < nKeys.length; nk++) {
            var nConcerns = cappObj.narratives[nKeys[nk]].concerns || [];
            for (var ci = 0; ci < nConcerns.length; ci++) {
              var rcRow = nConcerns[ci];
              var rowText = (String(rcRow.concern || "") + " " + String(rcRow.component || "") + " " + String(rcRow.category || "")).toLowerCase();
              var scores = rcRow.scores || {};
              var maxSc = Math.max.apply(null, Object.keys(scores).map(function (lu) { return Number(scores[lu]) || 0; }).concat([0]));
              if (maxSc > 0) {
                for (var sIdx = 0; sIdx < secRcLabels.length; sIdx++) {
                  if (rowText.indexOf(secRcLabels[sIdx]) !== -1 || secRcLabels[sIdx].indexOf(String(rcRow.concern || "").toLowerCase()) !== -1) return true;
                }
              }
            }
          }
        }
        return false;
      }

      if (practice.supportingPractices) {
        var nonAltKeys = Object.keys(practice.supportingPractices).filter(function (grp) {
          return !/Alternatives$/i.test(grp.trim());
        });
        if (nonAltKeys.length > 0) {
          var triggerHints = getSupportingTriggerHints(practice.code, node.scenarioId);
          var filteredGroupsHtml = "";
          var allGroupsHtml = "";
          var totalCount = 0;
          var matchedCount = 0;

          nonAltKeys.forEach(function (grp) {
            var items = practice.supportingPractices[grp] || [];
            var grpMatchedItems = [];
            var grpAllItems = [];

            items.forEach(function (itemStr) {
              var cleanStr = String(itemStr).trim();
              var spaceIdx = cleanStr.indexOf(" ");
              var supCode = spaceIdx !== -1 ? cleanStr.slice(0, spaceIdx) : cleanStr;
              var parsedTitle = spaceIdx !== -1 ? cleanStr.slice(spaceIdx + 1).trim() : cleanStr;
              var catalogMeta = (typeof PRACTICE_CATALOG !== "undefined" && PRACTICE_CATALOG[supCode]) ? PRACTICE_CATALOG[supCode] : null;
              var title = catalogMeta ? catalogMeta.name : parsedTitle;
              var isChecked = selectedSupportingCodes.indexOf(supCode) !== -1;
              var chosenScenId = selectedSupportingScenarios[supCode];
              var chosenScenObj = (chosenScenId && chosenScenId !== "CATALOG_ONLY") ? resolveEffectiveScenario(chosenScenId) : null;
              var hintText = triggerHints[supCode] || "";

              var statusPill = "";
              if (isChecked) {
                statusPill = chosenScenObj
                  ? '<span style="font-size:0.74rem; font-weight:700; color:#15803d; background:#dcfce7; border:1px solid #86efac; border-radius:4px; padding:2px 6px;">' + chosenScenObj.name + '</span>'
                  : (chosenScenId === "CATALOG_ONLY"
                    ? '<span style="font-size:0.74rem; font-weight:700; color:#1d4ed8; background:#dbeafe; border-radius:4px; padding:2px 6px;">Included</span>'
                    : '<span style="font-size:0.74rem; font-weight:700; color:#b45309; background:#fef3c7; border-radius:4px; padding:2px 6px;">Scenario needed</span>');
              }

              var rowHtml = '<div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; background:' + (isChecked ? '#f0fdf4' : '#ffffff') + '; border:1px solid ' + (isChecked ? '#86efac' : '#e2e8f0') + '; border-radius:6px; padding:6px 10px;">' +
                '<label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:0.82rem; color:#0f172a; flex:1; min-width:220px;">' +
                  '<input type="checkbox" ' + (isChecked ? 'checked ' : '') + 'onchange="togglesupportingPractice(\'' + supCode + '\')" style="width:15px; height:15px; cursor:pointer;" />' +
                  '<span><strong>CPS ' + supCode + '</strong> &mdash; ' + title +
                  (hintText ? ' <span style="font-size:0.74rem; color:#1d4ed8; font-weight:600;">(' + hintText + ')</span>' : '') +
                  '</span>' +
                '</label>' +
                '<div style="display:flex; align-items:center; gap:6px;">' +
                  statusPill +
                  '<button type="button" class="btn-secondary" style="padding:3px 8px; font-size:0.75rem;" onclick="openSupportingPicker(\'' + supCode + '\')">' + (chosenScenId ? 'Edit Scenario' : 'Choose Scenario') + '</button>' +
                '</div>' +
              '</div>';

              totalCount++;
              grpAllItems.push(rowHtml);
              if (supportsSelectedSecondaryRc(supCode)) {
                matchedCount++;
                grpMatchedItems.push(rowHtml);
              }
            });

            if (grpAllItems.length > 0) {
              allGroupsHtml += '<div style="margin-bottom:10px;"><div style="font-size:0.78rem; font-weight:700; color:#334155; margin-bottom:5px;">' + grp + '</div><div style="display:flex; flex-direction:column; gap:5px;">' + grpAllItems.join("") + '</div></div>';
            }
            if (grpMatchedItems.length > 0) {
              filteredGroupsHtml += '<div style="margin-bottom:10px;"><div style="font-size:0.78rem; font-weight:700; color:#334155; margin-bottom:5px;">' + grp + '</div><div style="display:flex; flex-direction:column; gap:5px;">' + grpMatchedItems.join("") + '</div></div>';
            }
          });

          var bodyId = "step2-body-" + practice.code;
          var allWrapId = "step2-all-" + practice.code;
          var filtWrapId = "step2-filt-" + practice.code;
          var startExpanded = hasSecondaryRcs || selectedSupportingCodes.length > 0;
          var headerTitle = hasSecondaryRcs
            ? ("Step 2: Select Supporting &amp; Facilitating Practices (" + matchedCount + " Matching Tier 2 RC" + (matchedCount === 1 ? "" : "s") + ")")
            : "Step 2: Add Facilitating Practices (Optional)";

          supportHtml = '<div style="margin-top:16px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:12px 14px;">' +
            '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">' +
              '<button type="button" onclick="var b=document.getElementById(\'' + bodyId + '\'); var open=b.style.display===\'block\'; b.style.display=open?\'none\':\'block\'; this.querySelector(\'.s2-arrow\').textContent=open?\'▸\':\'▾\';" ' +
                'style="background:none; border:none; padding:0; cursor:pointer; font-size:0.84rem; font-weight:800; color:#1e293b; text-transform:uppercase; display:flex; align-items:center; gap:6px;">' +
                '<span class="s2-arrow">' + (startExpanded ? '▾' : '▸') + '</span>' + headerTitle +
              '</button>' +
              '<button type="button" class="btn-primary" style="padding:6px 12px; font-size:0.8rem;" onclick="openPlanSummary()">Review Plan Summary (' + (1 + selectedSupportingCodes.length) + ' CPS) &rarr;</button>' +
            '</div>' +
            '<div id="' + bodyId + '" style="display:' + (startExpanded ? 'block' : 'none') + '; margin-top:8px;">';

          if (hasSecondaryRcs && matchedCount < totalCount) {
            supportHtml += '<div style="font-size:0.8rem; color:#475569; margin-bottom:10px;">Showing practices addressing your selected Tier 2 Secondary Resource Concern(s).</div>' +
              '<div id="' + filtWrapId + '">' + (filteredGroupsHtml || '<div style="font-size:0.8rem; color:#64748b; margin-bottom:8px;">No linked supporting practices directly score on the selected Tier 2 concern(s).</div>') + '</div>' +
              '<div id="' + allWrapId + '" style="display:none;">' + allGroupsHtml + '</div>' +
              '<div style="margin-top:6px;">' +
                '<button type="button" onclick="var f=document.getElementById(\'' + filtWrapId + '\'); var a=document.getElementById(\'' + allWrapId + '\'); var showAll=a.style.display===\'none\'; a.style.display=showAll?\'block\':\'none\'; f.style.display=showAll?\'none\':\'block\'; this.textContent=showAll?\'▾ Show Only Tier 2 Matching Practices (' + matchedCount + ')\':\'▸ Show All Facilitating Practices (' + totalCount + ')\';" ' +
                  'style="background:#ffffff; border:1px solid #cbd5e1; color:#334155; font-size:0.78rem; font-weight:600; padding:4px 10px; border-radius:5px; cursor:pointer;">' +
                  '▸ Show All Facilitating Practices (' + totalCount + ')' +
                '</button>' +
              '</div>';
          } else {
        supportHtml += 'Check any facilitating practices needed to install or protect this primary practice, then choose a scenario for each.' +
        allGroupsHtml;
        }
        supportHtml += '' +
        'Build Conservation Plan Summary (' + (1 + selectedSupportingCodes.length) + ' CPS) →' +
        '' +
        '';
        }
      }  

      var stateGuardrailHtml = "";
      if (node.stateGuardrail) {
        stateGuardrailHtml =
          '<div style="background:#fef3c7; border-left:4px solid #d97706; padding:10px 12px; border-radius:6px; margin-bottom:10px; font-size:0.86rem; color:#78350f;">' +
            '<strong>&#9888; State Technical Guardrail:</strong> ' + node.stateGuardrail +
          '</div>';
      }

      var stateNoteHtml = "";
      if (node.stateNote) {
        stateNoteHtml =
          '<div style="background:#e0f2fe; border-left:4px solid #0284c7; padding:8px 12px; border-radius:6px; margin-bottom:10px; font-size:0.84rem; color:#0c4a6e;">' +
            '<strong>&#8505; State Cost-List Note:</strong> ' + node.stateNote +
          '</div>';
      }

      wrapper.innerHTML =
        '<div class="node-result">' +
          '<h3>&#9989; ' + primaryTitle + '</h3>' +
          '<div class="capp-badge"><strong>CAPP Narrative:</strong> ' + activeCappLabel + '</div>' +
          stateGuardrailHtml +
          stateNoteHtml +
          '<p><strong>Required Criteria &amp; Specs:</strong> ' + primaryCriteria + '</p>' +
          '<p><strong>Operation &amp; Maintenance (O&amp;M):</strong> ' + primaryOm + '</p>' +
          supportHtml +
        '</div>';
    }
  } else {

    var badgeClass = "badge-black";
    var badgeLabel = node.title ? ("◆ " + node.title) : "◆ Pre-Condition Gate";
    if (node.type === "capp") {
      badgeClass = "badge-yellow";
      badgeLabel = node.title ? (yellowDiamondHtml + " " + node.title) : (yellowDiamondHtml + " CAPP Narrative Gate");
    }
    if (node.type === "scenario_gate" || node.type === "scenario") {
      badgeClass = "badge-blue";
      badgeLabel = node.title ? ("🔷 " + node.title) : "🔷 Payment Scenario Gate";
    }

        var optsHtml = '<div class="options-grid">';
    var visibleCount = 0;
    var cappDetailItems = [];

    node.options.forEach(function (opt, idx) {
      if (opt.disabledInState) return;
      visibleCount++;
      var rawLabel = opt.label || opt.cappCode || "Select";
      if (node.type === "capp" && typeof CAPP_DATA !== "undefined" && CAPP_DATA[currentPracticeCode] && CAPP_DATA[currentPracticeCode].narratives) {
        var cCode = String(opt.cappCode || rawLabel).split(/[—\-–\/]/)[0].trim();
        var nObj = CAPP_DATA[currentPracticeCode].narratives[cCode];
        var fullTitle = nObj ? (nObj.title || nObj.description || "") : "";
        var shortTitle = (nObj && nObj.shortTitle) ? nObj.shortTitle : getCappGatePillText(currentPracticeCode, cCode, fullTitle);
        if (shortTitle) {
          rawLabel = "<strong>" + cCode + "</strong> — " + shortTitle;
        }
        if (fullTitle) {
          cappDetailItems.push('<div style="margin-bottom:6px;"><strong>' + cCode + ':</strong> ' + fullTitle + '</div>');
        }
      }
      var displayLabel = rawLabel;
      optsHtml += '<button class="option-btn" onclick="selectOption(' + idx + ')">' + displayLabel + '</button>';
    });

    if (visibleCount === 0) {
      optsHtml += '<div class="node-stop"><strong>No Active Scenarios in Selected State:</strong> All scenarios under this gate are disabled in the active State Profile.</div>';
    }
    optsHtml += '</div>';

    if (node.type === "capp" && cappDetailItems.length > 0) {
      var detailBoxId = "capp-full-details-" + currentPracticeCode;
      optsHtml +=
        '<div style="margin-top:8px;">' +
          '<button type="button" onclick="var el=document.getElementById(\'' + detailBoxId + '\'); var open=el.style.display===\'block\'; el.style.display=open?\'none\':\'block\'; this.textContent=open?\'▸ Full CAPP Narrative Details\':\'▾ Hide Full CAPP Narrative Details\';" ' +
          'style="background:none; border:1px solid #cbd5e1; color:#334155; font-size:0.78rem; font-weight:600; padding:3px 9px; border-radius:4px; cursor:pointer;">' +
          '▸ Full CAPP Narrative Details</button>' +
          '<div id="' + detailBoxId + '" style="display:none; margin-top:6px; padding:9px 11px; background:#f8fafc; border-left:3px solid #f59e0b; border-radius:4px; font-size:0.83rem; line-height:1.45; color:#1e293b;">' +
            cappDetailItems.join("") +
          '</div>' +
        '</div>';
    }
    var promptText = getNodePromptText(node);

    wrapper.innerHTML =
      '<div class="node-decision">' +
        '<span class="node-type-badge ' + badgeClass + '">' + badgeLabel + '</span>' +
        '<div class="node-question">' + promptText + '</div>' +
        (node.hint ? '<div class="node-hint">' + node.hint + '</div>' : '') +
        optsHtml +
      '</div>';
  }

    questionEl.appendChild(wrapper);
  var backBtn = document.getElementById("back-btn") || document.getElementById("undo-btn") || document.getElementById("btn-back") || Array.from(document.querySelectorAll("#flow-container button")).find(function (b) { return b.textContent.indexOf("Back") !== -1; });
  if (backBtn) backBtn.disabled = (stepHistory.length === 0);
}

function selectOption(optionIndex) {
  var practice = PRACTICES[currentPracticeCode];
  var node = practice.nodes[currentNodeId];
  var chosen = node.options[optionIndex];
  var displayLabel = chosen.label || chosen.cappCode || "";

      stepHistory.push({
    nodeId: currentNodeId,
    nodeType: node.type,
    gateColor: node.gateColor || node.color || "",
    title: node.title || "",
    question: getNodePromptText(node),
    answer: displayLabel
  });

  // Sync CAPP drawer tab if planner selected a CAPP Narrative gate option
  if (chosen.cappCode) {
    var cleanCode = chosen.cappCode.split("/")[0].trim();
    renderCappDrawer(currentPracticeCode, currentCappState.landUse, cleanCode);
  }

  currentNodeId = chosen.next;
  renderNode();
}

function goBack() {
  if (stepHistory.length === 0) return;
  var last = stepHistory.pop();
  currentNodeId = last.nodeId;
  renderNode();
}
var stepBack = goBack;
var undoStep = goBack;

function restartFlow() {
  if (!currentPracticeCode) return;
  startPractice(currentPracticeCode);
}
var restartCurrentPractice = restartFlow;

function backToMenu() {
  currentPracticeCode = null;
  currentNodeId = null;
  stepHistory = [];
  document.getElementById("flow-container").classList.add("hidden");

  var filterBar = document.getElementById("habitat-filter-bar");
  if (filterBar) filterBar.classList.remove("hidden");

  document.getElementById("practice-selector").classList.remove("hidden");
  renderPracticeCards();
}
var resetFlow = backToMenu;

// ============================================================================
// FY27 National CAPP / CPPE Drawer Renderer & One-Click Copy Utility
// Requires: data-capp.js (CAPP_DATA, CAPP_LAND_USES) & optional data-cppe.js (CPPE_DATA)
// ============================================================================
function buildCappDrawerPracticeTabsHtml(activeCodeStr) {
  var primaryCodeStr = String(currentPracticeCode || "");
  if (!primaryCodeStr || !Array.isArray(selectedSupportingCodes) || selectedSupportingCodes.length === 0) {
    return "";
  }
  var allCodes = [primaryCodeStr];
  selectedSupportingCodes.forEach(function (c) {
    var s = String(c);
    if (allCodes.indexOf(s) === -1) allCodes.push(s);
  });

  var tabs = allCodes.map(function (c) {
    var isSelected = c === activeCodeStr;
    var meta = (typeof PRACTICE_CATALOG !== "undefined" && PRACTICE_CATALOG[c]) ? PRACTICE_CATALOG[c] : null;
    var shortName = meta ? (" &mdash; " + meta.name) : "";
    var roleTag = (c === primaryCodeStr) ? " (Primary)" : "";
    var btnStyle = isSelected
      ? "padding:5px 10px; border-radius:6px; border:2px solid #15803d; background:#15803d; color:#ffffff; font-size:0.78rem; font-weight:800; cursor:pointer;"
      : "padding:5px 10px; border-radius:6px; border:1px solid #cbd5e1; background:#ffffff; color:#1e293b; font-size:0.78rem; font-weight:600; cursor:pointer;";
    return '<button type="button" style="' + btnStyle + '" onclick="renderCappDrawer(\'' + c + '\', currentCappState.landUse, null)">CPS ' + c + roleTag + shortName + '</button>';
  }).join("");

  return '<div style="margin-bottom:10px; padding:8px 10px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px;">' +
    '<div style="font-size:0.72rem; font-weight:800; text-transform:uppercase; color:#475569; margin-bottom:6px;">View FY27 CAPP &amp; CPPE For Selected Practice:</div>' +
    '<div style="display:flex; flex-wrap:wrap; gap:6px;">' + tabs + '</div>' +
  '</div>';
}

function renderCappDrawer(practiceCode, selectedLandUse, selectedNarrative) {
  const container = document.getElementById("capp-drawer-body");
  if (!container) return;

  const resolvedLu = (selectedLandUse !== undefined && selectedLandUse !== null)
    ? selectedLandUse
    : resolveCappLandUseFromFilter();

    const codeStr = String(practiceCode);
  const practiceTabsHtml = buildCappDrawerPracticeTabsHtml(codeStr);
  const practice = (typeof CAPP_DATA !== "undefined") ? CAPP_DATA[codeStr] : null;
  const cppePractice = (typeof CPPE_DATA !== "undefined") ? CPPE_DATA[codeStr] : null;

  if (!practice) {
    container.innerHTML = practiceTabsHtml + `
      <div class="capp-empty">
        No FY27 CAPP matrix data loaded yet for <strong>CPS-${codeStr}</strong>. Switch back to <strong>CPS-${currentPracticeCode}</strong> above or load supporting CAPP/CPPE rows.
      </div>`;
    return;
  }

  const narrativeCodes = Object.keys(practice.narratives);
  const activeNarrativeCode = (selectedNarrative && practice.narratives[selectedNarrative])
    ? selectedNarrative
    : narrativeCodes[0];

  currentCappState = {
    practiceCode: codeStr,
    landUse: resolvedLu,
    narrativeCode: activeNarrativeCode
  };

  const narrative = practice.narratives[activeNarrativeCode];

  const rows = narrative.concerns
    .map(item => {
      const score = resolvedLu === "ALL"
        ? Math.max(...Object.values(item.scores))
        : item.scores[resolvedLu];
      const isPlannerRc = matchesSelectedResourceConcern(item);
      return { ...item, displayScore: score, isPlannerRc };
    })
    .filter(item => item.displayScore !== undefined)
    .sort((a, b) => {
      if (a.isPlannerRc !== b.isPlannerRc) return a.isPlannerRc ? -1 : 1;
      return b.displayScore - a.displayScore;
    });

  const getBadgeStyle = (val) => {
    if (val >= 40) return "background:#14532d; color:#ffffff; padding:2px 8px; border-radius:999px; font-weight:700; font-size:0.8rem;";
    if (val >= 20) return "background:#1d4ed8; color:#ffffff; padding:2px 8px; border-radius:999px; font-weight:700; font-size:0.8rem;";
    if (val > 0)   return "background:#e2e8f0; color:#1e293b; padding:2px 8px; border-radius:999px; font-weight:700; font-size:0.8rem;";
    return "background:#f8fafc; color:#64748b; padding:2px 8px; border-radius:999px; font-weight:600; font-size:0.8rem;";
  };

  const getCppeBadge = (rcName, compName) => {
    if (!cppePractice || !Array.isArray(cppePractice.effects)) {
      return '<span style="font-size:0.74rem; color:#94a3b8; font-style:italic;">Pending CPPE file</span>';
    }
    const target = ((rcName || "") + " " + (compName || "")).toLowerCase();
    const match = cppePractice.effects.find(ef => {
      const k = (ef.concern || "").toLowerCase();
      return k && (target.indexOf(k) !== -1 || k.indexOf(target) !== -1);
    });
    if (!match) return '<span style="font-size:0.74rem; color:#94a3b8;">&mdash;</span>';
        const rating = Number(match.score !== undefined ? match.score : match.rating);
    const label = match.label || (rating > 0 ? "+" + rating : String(rating));
    const bg = rating >= 3 ? "#dcfce7" : (rating > 0 ? "#eff6ff" : (rating < 0 ? "#fee2e2" : "#f1f5f9"));
    const fg = rating >= 3 ? "#14532d" : (rating > 0 ? "#1e3a8a" : (rating < 0 ? "#991b1b" : "#475569"));
    return `<span title="${(match.rationale || "").replace(/"/g, '&quot;')}" style="display:inline-block; background:${bg}; color:${fg}; padding:2px 7px; border-radius:4px; font-weight:700; font-size:0.76rem; cursor:help;">${label}</span>`;
  };

  const landUsesList = (typeof CAPP_LAND_USES !== "undefined") ? CAPP_LAND_USES : [];
  const syncTag = (activeHabitatFilter !== "ALL" && resolvedLu !== "ALL")
    ? `<span style="font-size:0.72rem; font-weight:700; color:#15803d; background:#dcfce7; border:1px solid #86efac; padding:2px 6px; border-radius:4px;">Synced to Tier 3 Filter</span>`
    : "";

   container.innerHTML = `${practiceTabsHtml}
          <div class="capp-toolbar" style="display:flex; flex-wrap:wrap; align-items:center; gap:0.65rem; margin-bottom:0.75rem; width:100%;">
        <div class="capp-narrative-tabs" style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
          ${codeStr === String(currentPracticeCode || "")
            ? `<span style="display:inline-flex; align-items:center; gap:6px; padding:5px 11px; border-radius:6px; background:#fef3c7; border:1.5px solid #dc2626; color:#78350f; font-size:0.82rem; font-weight:700;">
                <span style="display:inline-block; width:8px; height:8px; background:#f59e0b; border:1.5px solid #dc2626; transform:rotate(45deg);"></span>
                Selected Narrative: ${activeNarrativeCode}
              </span>`
            : narrativeCodes.map(nCode => {
                const isActive = nCode === activeNarrativeCode;
                const nTitle = (practice.narratives[nCode].title || "").replace(/"/g, "&quot;");
                const tabStyle = isActive
                  ? "padding:4px 10px; border-radius:5px; border:2px solid #15803d; background:#15803d; color:#ffffff; font-size:0.8rem; font-weight:700; cursor:pointer;"
                  : "padding:4px 10px; border-radius:5px; border:1px solid #cbd5e1; background:#ffffff; color:#1e293b; font-size:0.8rem; font-weight:600; cursor:pointer;";
                return `<button type="button" class="capp-tab ${isActive ? "active" : ""}" style="${tabStyle}" title="${nTitle}" onclick="renderCappDrawer('${codeStr}', '${resolvedLu}', '${nCode}')">Narrative ${nCode}</button>`;
              }).join("")}
        </div>

        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.5rem;">
          ${syncTag}
          <label class="capp-landuse-filter" style="display:flex; align-items:center; gap:0.4rem; font-size:0.85rem; font-weight:600; color:#334155;">
            <span>Land Use:</span>
            <select onchange="renderCappDrawer('${codeStr}', this.value, '${activeNarrativeCode}')" style="padding:4px 8px; border-radius:5px; border:1px solid #cbd5e1; font-size:0.84rem; background:#ffffff;">
              <option value="ALL" ${resolvedLu === "ALL" ? "selected" : ""}>All Land Uses (Max Score)</option>
              ${landUsesList.map(lu => `<option value="${lu}" ${resolvedLu === lu ? "selected" : ""}>${lu}</option>`).join("")}
            </select>
          </label>
        </div>

        <button type="button" id="btn-copy-capp" class="capp-copy-btn" onclick="copyCappSummary(this)" style="margin-left:auto; padding:6px 14px; border-radius:6px; border:1px solid #166534; background:#15803d; color:#ffffff; font-size:0.84rem; font-weight:700; letter-spacing:0.01em; cursor:pointer; box-shadow:0 1px 2px rgba(0,0,0,0.14); display:inline-flex; align-items:center; gap:6px;">
          📋 Copy CAPP / CPPE Summary
        </button>
      </div>
    <div class="capp-narrative-desc" style="margin-bottom:0.75rem; padding:0.65rem 0.85rem; border-radius:6px; background:rgba(0,0,0,0.03); font-size:0.9rem;">
      <strong>Narrative ${activeNarrativeCode} (${practice.name}):</strong> ${narrative.description}
    </div>

    ${rows.length === 0
      ? `<p class="capp-empty">No positive CAPP scores for <strong>${resolvedLu}</strong> under Narrative <strong>${activeNarrativeCode}</strong>.</p>`
      : `<div style="overflow-x:auto;">
          <table class="capp-table" style="width:100%; border-collapse:collapse;">
            <thead>
              <tr style="border-bottom:2px solid #cbd5e1;">
                <th style="text-align:left; padding:0.5rem;">Resource Concern Component</th>
                <th style="text-align:left; padding:0.5rem;">Resource Concern &amp; Category</th>
                <th style="text-align:center; padding:0.5rem; white-space:nowrap;">CPPE Effect</th>
                <th style="text-align:right; padding:0.5rem; white-space:nowrap;">
                  ${resolvedLu === "ALL" ? "Max CAPP" : resolvedLu + " CAPP"}
                </th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr style="border-bottom:1px solid #e2e8f0; ${r.isPlannerRc ? "background:#f0fdf4;" : ""}">
                  <td style="padding:0.5rem; vertical-align:top;">
                    <strong>${r.component}</strong>
                    ${r.isPlannerRc ? '<div style="display:inline-block; margin-left:6px; font-size:0.68rem; font-weight:800; color:#14532d; background:#bbf7d0; padding:1px 6px; border-radius:4px;">Selected RC</div>' : ''}
                  </td>
                  <td style="padding:0.5rem; vertical-align:top;">
                    <div>${r.concern}</div>
                    <small style="opacity:0.75;">${r.category}</small>
                  </td>
                  <td style="padding:0.5rem; text-align:center; vertical-align:top;">
                    ${getCppeBadge(r.concern, r.component)}
                  </td>
                  <td style="padding:0.5rem; text-align:right; vertical-align:top;">
                    <span style="${getBadgeStyle(r.displayScore)}">${r.displayScore}</span>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>`
    }
  `;
}

function copyCappSummary(btnEl) {
  const { practiceCode, landUse, narrativeCode } = currentCappState;
  const practice = (typeof CAPP_DATA !== "undefined") ? CAPP_DATA[practiceCode] : null;
  const narrative = practice && practice.narratives ? practice.narratives[narrativeCode] : null;
  if (!practice || !narrative) return;

  const rows = narrative.concerns
    .map(item => ({
      component: item.component,
      concern: item.concern,
      score: landUse === "ALL" ? Math.max(...Object.values(item.scores)) : item.scores[landUse]
    }))
    .filter(item => item.score !== undefined)
    .sort((a, b) => b.score - a.score);

  const header = `FY27 CAPP / CPPE Summary — CPS-${practiceCode}: ${practice.name} | Narrative ${narrativeCode}: ${narrative.title} | Land Use: ${landUse === "ALL" ? "All Land Uses (Max)" : landUse}`;
  const lines = rows.map(r => `• ${r.component} (${r.concern}): CAPP ${r.score}`);
  const clipboardText = [header, narrative.description, "", ...lines].join("\n");

  navigator.clipboard.writeText(clipboardText).then(() => {
    if (!btnEl) return;
    const originalLabel = btnEl.textContent;
    btnEl.textContent = "Copied!";
    btnEl.disabled = true;
    setTimeout(() => {
      btnEl.textContent = originalLabel;
      btnEl.disabled = false;
    }, 1800);
  }).catch(() => {
    alert("Unable to copy to clipboard. Please check browser permissions.");
  });
}

// ==========================================
// PIN-PROTECTED ADMINISTRATOR PANEL LOGIC
// ==========================================
function openAdminModal() {
  var modal = document.getElementById("admin-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  document.getElementById("admin-pin-input").value = "";
  document.getElementById("admin-pin-error").textContent = "";
}

function closeAdminModal() {
  var modal = document.getElementById("admin-modal");
  if (modal) modal.classList.add("hidden");
}

function verifyAdminPin() {
  var entered = document.getElementById("admin-pin-input").value.trim();
  var expected = (typeof FISCAL_YEAR_CONFIG !== "undefined" && FISCAL_YEAR_CONFIG.adminPin) ? FISCAL_YEAR_CONFIG.adminPin : "2027";
  if (entered !== expected) {
    document.getElementById("admin-pin-error").textContent = "Incorrect PIN. Please try again.";
    return;
  }
  document.getElementById("admin-pin-gate").classList.add("hidden");
  document.getElementById("admin-controls").classList.remove("hidden");
  populateAdminDropdowns();
}

function populateAdminDropdowns() {
  document.getElementById("admin-fy-input").value = FISCAL_YEAR_CONFIG.fiscalYearLabel || "FY 2027";

  var stSelect = document.getElementById("admin-state-select");
  stSelect.innerHTML = "";
  Object.keys(FISCAL_YEAR_CONFIG.stateProfiles).forEach(function (code) {
    var opt = document.createElement("option");
    opt.value = code;
    opt.textContent = FISCAL_YEAR_CONFIG.stateProfiles[code].label;
    if (code === activeStateCode) opt.selected = true;
    stSelect.appendChild(opt);
  });

  var scSelect = document.getElementById("admin-scenario-select");
  scSelect.innerHTML = "";
  var sourceList = BASE_SCENARIOS_CLONE || SCENARIOS || [];
  sourceList.forEach(function (sc) {
    var opt = document.createElement("option");
    opt.value = sc.id;
    opt.textContent = "CPS " + sc.code + " | Scen " + sc.scenarioNum + " - " + sc.name;
    scSelect.appendChild(opt);
  });

  loadAdminScenarioFields();
}

function loadAdminScenarioFields() {
  var stateCode = document.getElementById("admin-state-select").value;
  var scenId = document.getElementById("admin-scenario-select").value;
  var sourceList = BASE_SCENARIOS_CLONE || SCENARIOS || [];
  var baseScen = sourceList.find(function (s) { return s.id === scenId; }) || {};

  var profile = FISCAL_YEAR_CONFIG.stateProfiles[stateCode] || { overrides: {} };
  var patch = (profile.overrides && profile.overrides[scenId]) || {};
  var natPatch = (FISCAL_YEAR_CONFIG.nationalOverrides && FISCAL_YEAR_CONFIG.nationalOverrides[scenId]) || {};

  document.getElementById("admin-scen-enabled").checked = (patch.enabled !== false);
  document.getElementById("admin-scen-rate").value = patch.rate || baseScen.rate || "";
  document.getElementById("admin-scen-total").value = patch.typicalTotal || baseScen.typicalTotal || "";
  document.getElementById("admin-scen-capp").value = patch.capp || baseScen.capp || "";
  document.getElementById("admin-scen-techspec").value = patch.techSpec || natPatch.techSpec || "";
  document.getElementById("admin-scen-statenote").value = patch.stateNote || natPatch.stateNote || "";
  document.getElementById("admin-save-status").textContent = "";
}

function applyAdminChangeInBrowser() {
  var newFy = document.getElementById("admin-fy-input").value.trim();
  if (newFy) {
    FISCAL_YEAR_CONFIG.fiscalYearLabel = newFy;
    var fySub = document.getElementById("header-fy-subtitle");
    if (fySub) fySub.textContent = newFy;
  }

  var stateCode = document.getElementById("admin-state-select").value;
  var scenId = document.getElementById("admin-scenario-select").value;
  if (!FISCAL_YEAR_CONFIG.stateProfiles[stateCode].overrides) {
    FISCAL_YEAR_CONFIG.stateProfiles[stateCode].overrides = {};
  }

  var entry = {};
  if (!document.getElementById("admin-scen-enabled").checked) {
    entry.enabled = false;
  }
  var r = document.getElementById("admin-scen-rate").value.trim();
  var t = document.getElementById("admin-scen-total").value.trim();
  var c = document.getElementById("admin-scen-capp").value.trim();
  var ts = document.getElementById("admin-scen-techspec").value.trim();
  var sn = document.getElementById("admin-scen-statenote").value.trim();

  if (r) entry.rate = r;
  if (t) entry.typicalTotal = t;
  if (c) entry.capp = c;
  if (ts) entry.techSpec = ts;
  if (sn) entry.stateNote = sn;

  FISCAL_YEAR_CONFIG.stateProfiles[stateCode].overrides[scenId] = entry;
  changeStateProfile(stateCode, false);
  document.getElementById("admin-save-status").textContent = "Applied to live preview! Click 'Export rates-config.js' to download the updated file for GitHub.";
}

function downloadUpdatedRatesConfig() {
  applyAdminChangeInBrowser();
  var fileContent =
    "// rates-config.js — Exported from NRCS Biology Practice TA-FA Flowchart Maker Admin Panel\n" +
    "var FISCAL_YEAR_CONFIG = " + JSON.stringify(FISCAL_YEAR_CONFIG, null, 2) + ";\n\n" +
    "var BASE_PRACTICES_CLONE = null;\n" +
    "var BASE_SCENARIOS_CLONE = null;\n\n" +
    applyStateProfile.toString() + "\n";

  var blob = new Blob([fileContent], { type: "application/javascript" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "rates-config.js";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
