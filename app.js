// app.js — National/State Profile Selector, Single-Row Habitat Filter, Admin Panel & Flowchart Controller
var currentPracticeCode = null;
var currentNodeId = null;
var stepHistory = [];
var activePrimaryRc = "ALL";
var activeSecondaryRcs = [];
var activeHabitatFilter = "ALL";
var activeStateCode = localStorage.getItem("nrcs_selected_state") || "NATIONAL";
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
      var cappFy = (typeof CAPP_CATALOG !== "undefined" && CAPP_CATALOG.fiscalYear) ? CAPP_CATALOG.fiscalYear : "FY27";
      var schedFy = (typeof PAYMENT_SCHEDULES !== "undefined" && PAYMENT_SCHEDULES.fiscalYear) ? PAYMENT_SCHEDULES.fiscalYear : "FY26";
      p.source = (meta.cpsRevision || p.source) + ", " + cappFy + " CAPP & " + schedFy + " Scenarios";
    }

    // 2. Hydrate Annual CAPP Narratives from data-capp.js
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
      startPractice(currentPracticeCode);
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

function renderHabitatFilterBar() {
  var bar = document.getElementById("habitat-filter-bar");

  if (!bar || typeof FISCAL_YEAR_CONFIG === "undefined") return;

  bar.style.display = "block";
  bar.innerHTML = "";
  var rcs = getPrimaryRcMap();
  var secRcs = getSecondaryRcMap();
  var systems = FISCAL_YEAR_CONFIG.landUseDesignations || FISCAL_YEAR_CONFIG.habitatSystems || {};
  // Tier 1: Primary Resource Concern — Animal Category (Grouped by Upper-Tier Concern)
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
  // Half-width "Reset Resource Concern Filters" button
  if (rcs["ALL"]) {
    var allRow = document.createElement("div");
    allRow.style.cssText = "margin-bottom:8px;";
    var tier1ResetBtn = makeTier1Btn("ALL");
    tier1ResetBtn.style.width = "50%";
    tier1ResetBtn.style.minWidth = "260px";
    allRow.appendChild(tier1ResetBtn);
    tier1Wrap.appendChild(allRow);
  }
  // Two-column split: Terrestrial Habitat Concern vs. Aquatic Habitat Concerns
  var upperSplit = document.createElement("div");
  upperSplit.style.cssText = "display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:8px;";

  // Left Box: Terrestrial Habitat Concern
  var terrBox = document.createElement("div");
  terrBox.style.cssText = "padding:8px; background:#ffffff; border:1px solid #bbf7d0; border-radius:6px;";
  terrBox.innerHTML = '<div style="font-size:0.71rem; font-weight:800; color:#166534; text-transform:uppercase; margin-bottom:5px;">Terrestrial Habitat Concern</div>';
  if (rcs["TERRESTRIAL_WILDLIFE"]) {
    terrBox.appendChild(makeTier1Btn("TERRESTRIAL_WILDLIFE"));
  }
  upperSplit.appendChild(terrBox);

  // Right Box: Aquatic Habitat Concerns (with Elevated Water Temperature indented as subset)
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
      (rcObj.objective ? '<div style="margin-top:2px;"><strong>Objective:</strong> ' + rcObj.objective + '</div>' : '') +
      (rcObj.criteria ? '<div style="margin-top:2px;"><strong>Planning Criteria:</strong> ' + rcObj.criteria + '</div>' : '');
    tier1Wrap.appendChild(critBox);
  }
  bar.appendChild(tier1Wrap);
  // Tier 2: Secondary Resource Concerns (Multi-Select — Animal, Plant, Water, Soil, Air)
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
  // Tier 3: Finer Filter — NRCS Official Land Use Designations (NPPH Part 600)
  var tier3Wrap = document.createElement("div");
  tier3Wrap.style.cssText = "padding:10px 12px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px;";
  tier3Wrap.innerHTML = '<div style="font-size:clamp(0.84rem, 1.4vw, 0.96rem); font-weight:800; color:#334155; text-transform:uppercase; letter-spacing:0.03em; margin-bottom:8px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Tier 3 &mdash; NRCS Official Land Use Designation (NPPH Part 600 &mdash; Optional Filter)</div>';

  function makeTier3Btn(key) {
    var isActive = activeHabitatFilter === key;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = (key === "ALL") ? "🔄 Reset Land Use Filter (Show All 11 Practices)" : systems[key].label;
    btn.style.cssText = isActive
      ? "width:100%; padding:7px 9px; border-radius:6px; border:2px solid #334155; background:#334155; color:#ffffff; font-size:0.75rem; font-weight:700; cursor:pointer; text-align:left;"
      : "width:100%; padding:7px 9px; border-radius:6px; border:1px solid #cbd5e1; background:#ffffff; color:#334155; font-size:0.75rem; font-weight:600; cursor:pointer; text-align:left;";
    btn.onclick = function () { setHabitatFilter(key); };
    return btn;
  }

  // Highlighted half-width "Reset Land Use Filter" button on top
  if (systems["ALL"]) {
    var allLuRow = document.createElement("div");
    allLuRow.style.cssText = "margin-bottom:8px;";
    var tier3ResetBtn = makeTier3Btn("ALL");
    var isLuAllActive = activeHabitatFilter === "ALL";
    tier3ResetBtn.style.cssText = isLuAllActive
      ? "width:50%; min-width:260px; padding:7px 9px; border-radius:6px; border:2px solid #14532d; background:#14532d; color:#ffffff; font-size:0.76rem; font-weight:700; cursor:pointer; text-align:left;"
      : "width:50%; min-width:260px; padding:7px 9px; border-radius:6px; border:2px solid #15803d; background:#dcfce7; color:#14532d; font-size:0.76rem; font-weight:700; cursor:pointer; text-align:left;";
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

function renderPracticeCards() {
  var container = document.getElementById("practice-selector");
  container.innerHTML = "";
  var rcs = getPrimaryRcMap();
  var secRcs = getSecondaryRcMap();
  var primaryCodes = (rcs && rcs[activePrimaryRc]) ? rcs[activePrimaryRc].codes : null;
  var landUseMap = (typeof FISCAL_YEAR_CONFIG !== "undefined") ? (FISCAL_YEAR_CONFIG.landUseDesignations || FISCAL_YEAR_CONFIG.habitatSystems) : null;
  var habitatCodes = (landUseMap && landUseMap[activeHabitatFilter]) ? landUseMap[activeHabitatFilter].codes : null;

    var count = 0;
    Object.values(PRACTICES).forEach(function (practice) {
    if (primaryCodes && primaryCodes.indexOf(practice.code) === -1) return;
    if (habitatCodes && habitatCodes.indexOf(practice.code) === -1) return;
    count++;
    var matchedSecondary = activeSecondaryRcs.filter(function (rcKey) {
  return secRcs[rcKey] && secRcs[rcKey].codes.indexOf(practice.code) !== -1;
});

    var secBadgeHtml = matchedSecondary.length > 0
      ? '<div style="margin-top:6px; font-size:0.73rem; font-weight:700; color:#1d4ed8; background:#eff6ff; border:1px solid #bfdbfe; border-radius:4px; padding:2px 6px;">+ Addresses ' + matchedSecondary.length + ' Secondary RC' + (matchedSecondary.length > 1 ? 's' : '') + '</div>'
      : '';

    var card = document.createElement("div");
    card.className = "practice-card";
    card.onclick = function () { startPractice(practice.code); };
    card.innerHTML =
      '<span class="practice-code">CPS ' + practice.code + '</span>' +
      '<h3>' + practice.name + '</h3>' +
      '<p>' + practice.category + '</p>' +
      secBadgeHtml;
    container.appendChild(card);
  });

  if (count === 0) {
    container.innerHTML = '<div class="node-stop" style="grid-column:1/-1;"><strong>No Practices Match This Combination:</strong> Try resetting Tier 3 to <em>All Active CPS</em> or selecting a broader Primary Resource Concern.</div>';
  }
}
function startPractice(code) {
  currentPracticeCode = code;
  var practice = PRACTICES[code];
  stepHistory = [];
  currentNodeId = practice.startNode;

  var filterBar = document.getElementById("habitat-filter-bar");
  if (filterBar) filterBar.classList.add("hidden");

  document.getElementById("practice-selector").classList.add("hidden");
  document.getElementById("flow-container").classList.remove("hidden");

  var rcs = getPrimaryRcMap();
  var secRcs = getSecondaryRcMap();
  var landUseMap = (typeof FISCAL_YEAR_CONFIG !== "undefined") ? (FISCAL_YEAR_CONFIG.landUseDesignations || FISCAL_YEAR_CONFIG.habitatSystems) : {};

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

  // 2. 3-Column Client Planning Context Grid (Primary RC, Secondary RCs, Land Use)
  var secContentHtml = secondaryLabels.length > 0
    ? secondaryLabels.map(function (lbl) {
        return '<span style="display:inline-block; background:#dbeafe; color:#1e3a8a; font-size:0.75rem; font-weight:700; padding:2px 7px; border-radius:4px; margin:2px 4px 2px 0;">' + lbl + '</span>';
      }).join("")
    : '<span style="font-size:0.80rem; color:#64748b; font-style:italic;">None selected</span>';

  var triageGridHtml =
    '<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; margin-top:10px;">' +
      '<div style="background:#f0fdf4; border:1px solid #bbf7d0; border-left:4px solid #15803d; border-radius:6px; padding:8px 10px;">' +
        '<div style="font-size:0.68rem; font-weight:800; color:#166534; text-transform:uppercase; letter-spacing:0.04em; margin-bottom:3px;">Primary Resource Concern</div>' +
        '<div style="font-size:0.83rem; font-weight:700; color:#14532d; line-height:1.3;">' + primaryLabel + '</div>' +
      '</div>' +
      '<div style="background:#eff6ff; border:1px solid #bfdbfe; border-left:4px solid #1d4ed8; border-radius:6px; padding:8px 10px;">' +
        '<div style="font-size:0.68rem; font-weight:800; color:#1e40af; text-transform:uppercase; letter-spacing:0.04em; margin-bottom:3px;">Secondary Resource Concern(s)</div>' +
        '<div style="line-height:1.3;">' + secContentHtml + '</div>' +
      '</div>' +
      '<div style="background:#f8fafc; border:1px solid #cbd5e1; border-left:4px solid #475569; border-radius:6px; padding:8px 10px;">' +
        '<div style="font-size:0.68rem; font-weight:800; color:#334155; text-transform:uppercase; letter-spacing:0.04em; margin-bottom:3px;">Selected NRCS Land Use</div>' +
        '<div style="font-size:0.83rem; font-weight:700; color:#0f172a; line-height:1.3;">' + landUseLabel + '</div>' +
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
        '<div style="margin-top:10px; padding:8px 11px; background:#fffbeb; border:1px solid #fde68a; border-left:4px solid #d97706; border-radius:6px;">' +
          '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:4px;">' +
            '<span style="font-size:0.76rem; font-weight:800; color:#92400e; text-transform:uppercase; letter-spacing:0.03em;">&#8505;&#65039; Alternative Practices to Consider</span>' +
            '<span style="font-size:0.72rem; font-style:italic; color:#92400e;">Reference note only (not selectable here &mdash; use &ldquo;&larr; All Practices&rdquo; to switch)</span>' +
          '</div>' +
          altBadges +
        '</div>';
    }
  }
  // 4. Collapsible Drawer: Planner-Selected Resource Concerns Treated by This Practice
  var treatedPrimaryHtml = "";
  if (activePrimaryRc !== "ALL" && rcs[activePrimaryRc]) {
    var isPrimarySupported = rcs[activePrimaryRc].codes && rcs[activePrimaryRc].codes.indexOf(practice.code) !== -1;
    treatedPrimaryHtml = isPrimarySupported
      ? '<span style="display:inline-block; background:#dcfce7; color:#14532d; border:1px solid #86efac; font-weight:700; padding:2px 8px; border-radius:4px;">&#9989; ' + rcs[activePrimaryRc].label + '</span>'
      : '<span style="color:#b91c1c; font-weight:600;">Selected Primary RC (' + rcs[activePrimaryRc].label + ') is not treated by CPS ' + practice.code + '.</span>';
  } else {
    treatedPrimaryHtml = '<span style="color:#64748b; font-style:italic;">None specified on landing page (Tier 1 left unfiltered).</span>';
  }

  var treatedSecList = [];
  var untreatedSecList = [];
  activeSecondaryRcs.forEach(function (k) {
    if (!secRcs[k]) return;
    if (secRcs[k].codes && secRcs[k].codes.indexOf(practice.code) !== -1) {
      treatedSecList.push(secRcs[k].label);
    } else {
      untreatedSecList.push(secRcs[k].label);
    }
  });

  var treatedSecHtml = treatedSecList.length > 0
    ? treatedSecList.map(function (lbl) {
        return '<span style="display:inline-block; background:#dbeafe; color:#1e3a8a; border:1px solid #93c5fd; font-weight:700; padding:2px 8px; border-radius:4px; margin:2px 4px 2px 0;">&#9989; ' + lbl + '</span>';
      }).join("")
    : '<span style="color:#64748b; font-style:italic;">None selected (or none treated by CPS ' + practice.code + ').</span>';

  var untreatedSecHtml = untreatedSecList.length > 0
    ? '<div style="margin-top:6px; padding-top:6px; border-top:1px dashed #cbd5e1; color:#92400e;">' +
        '<strong>Requires Supporting / Companion Practice (Not Treated by CPS ' + practice.code + '):</strong> ' +
        untreatedSecList.join("; ") +
      '</div>'
    : '';

  var treatedCount = (activePrimaryRc !== "ALL" && rcs[activePrimaryRc] && rcs[activePrimaryRc].codes.indexOf(practice.code) !== -1 ? 1 : 0) + treatedSecList.length;

  var scopeDetailsHtml =
    '<details style="margin-top:8px; font-size:0.77rem; color:#475569;">' +
      '<summary style="cursor:pointer; font-weight:700; color:#334155; user-select:none;">View Resource Concerns Treated by CPS ' + practice.code + ' Based on Planner Inputs (' + treatedCount + ')</summary>' +
      '<div style="margin-top:5px; padding:8px 10px; background:#f8fafc; border-radius:5px; border:1px solid #e2e8f0; line-height:1.45;">' +
        '<div><strong style="color:#14532d;">Primary Resource Concern Treated:</strong> ' + treatedPrimaryHtml + '</div>' +
        '<div style="margin-top:6px;"><strong style="color:#1e3a8a;">Secondary Resource Concern(s) Treated by CPS ' + practice.code + ':</strong> ' + treatedSecHtml + '</div>' +
        untreatedSecHtml +
      '</div>' +
    '</details>';
  
  var bannerEl = document.getElementById("flow-practice-banner");
  bannerEl.style.cssText = "background:#ffffff; border:1px solid #cbd5e1; border-radius:10px; padding:14px 16px; margin-bottom:14px; box-shadow:0 1px 3px rgba(0,0,0,0.05);";
  bannerEl.innerHTML = headerBarHtml + triageGridHtml + altBannerHtml + scopeDetailsHtml;

  renderCurrentNode();
}

function resetFlow() {
  currentPracticeCode = null;
  currentNodeId = null;
  stepHistory = [];
  document.getElementById("flow-container").classList.add("hidden");
  var filterBar = document.getElementById("habitat-filter-bar");
  if (filterBar) filterBar.classList.remove("hidden");
  document.getElementById("practice-selector").classList.remove("hidden");
}

function restartCurrentPractice() {
  if (currentPracticeCode) {
    startPractice(currentPracticeCode);
  }
}

function undoStep() {
  if (stepHistory.length === 0) return;
  var prev = stepHistory.pop();
  currentNodeId = prev.nodeId;
  renderCurrentNode();
}

function selectOption(optionLabel, nextNodeId, cappCode) {
  var practice = PRACTICES[currentPracticeCode];
  var node = practice.nodes[currentNodeId];
  stepHistory.push({
    nodeId: currentNodeId,
    questionTitle: node.title,
    chosenLabel: optionLabel,
    cappCode: cappCode || null
  });
  currentNodeId = nextNodeId;
  renderCurrentNode();
}

function updateSupportingChecklist() {
  var practice = PRACTICES[currentPracticeCode];
  if (!practice || !practice.supportingPractices) return;

  document.querySelectorAll(".rc-support-checkbox").forEach(function (cb) {
    if (cb.parentElement) {
      cb.parentElement.classList.toggle("is-checked", cb.checked);
    }
  });

  var checkboxes = document.querySelectorAll(".rc-support-checkbox:checked");
  var outputEl = document.getElementById("selected-supporting-output");
  if (!outputEl) return;

  if (checkboxes.length === 0) {
    outputEl.innerHTML = '<em style="color:#4b5563;">No secondary resource concerns selected. Primary practice alone is sufficient.</em>';
    return;
  }

  var companionHtml = "";
  var alternativeHtml = "";

  Array.from(checkboxes).forEach(function (cb) {
    var groupKey = cb.value;
    var codes = practice.supportingPractices[groupKey] || [];
    var isAlternative = groupKey.toLowerCase().indexOf("alternative") !== -1;

    if (isAlternative) {
      alternativeHtml +=
        '<div class="node-card node-stop" style="margin-top:10px; padding:12px;">' +
          '<span class="badge-red-hexagon">&#128721; STOP &mdash; USE PREFERABLE ALTERNATIVE CPS</span>' +
          '<div style="font-weight:700; margin-bottom:4px;">' + groupKey + '</div>' +
          '<p style="font-size:0.86rem; margin-bottom:6px;">' +
            'Do <strong>not</strong> stack these practices with CPS ' + practice.code + ' on the same footprint. Replace CPS ' + practice.code + ' with the applicable primary practice below:' +
          '</p>' +
          '<div class="action-box" style="font-size:0.86rem;">' +
            'Preferable Alternative CPS Codes: ' + codes.join(", ") +
          '</div>' +
        '</div>';
    } else {
      companionHtml +=
        '<div style="margin-top:8px; padding:10px; background:#ecfdf5; border-left:5px solid #15803d; border-radius:6px;">' +
          '<div style="font-weight:700; color:#14532d; margin-bottom:2px;">&#9989; Companion Supporting Practices &mdash; ' + groupKey + ':</div>' +
          '<div style="font-size:0.86rem; color:#1f2937;">Add to plan alongside CPS ' + practice.code + ': <strong>' + codes.join(", ") + '</strong></div>' +
        '</div>';
    }
  });

  if (alternativeHtml && companionHtml) {
    companionHtml =
      '<div style="margin-top:12px; padding:8px 10px; background:#fef3c7; border-left:4px solid #d97706; border-radius:4px; font-size:0.84rem; color:#92400e;">' +
        '<strong>Note:</strong> Resolve the alternative practice selection above first before adding CPS ' + practice.code + ' companion practices.' +
      '</div>' +
      companionHtml;
  }

  outputEl.innerHTML = alternativeHtml + companionHtml;
}

function copyPlanSummary() {
  if (!currentPracticeCode) return;
  var practice = PRACTICES[currentPracticeCode];
  var node = practice.nodes[currentNodeId];
  var rcs = getPrimaryRcMap();
  var secRcs = getSecondaryRcMap();
  var primaryLabel = (activePrimaryRc !== "ALL" && rcs[activePrimaryRc]) ? rcs[activePrimaryRc].label : "Not Pre-Filtered (All Animal Habitat Concerns)";
  var secondaryLabels = activeSecondaryRcs.map(function (k) { return secRcs[k] ? secRcs[k].label : k; });
  var lines = [];
  lines.push("NRCS CONSERVATION PRACTICE TA-FA PLAN SUMMARY");
  lines.push("==============================================");
  lines.push("State / Schedule Profile: " + (document.getElementById("state-profile-status") ? document.getElementById("state-profile-status").textContent : activeStateCode));
  lines.push("Practice: CPS " + practice.code + " - " + practice.name);
  lines.push("Source: " + practice.source);
  lines.push("Client Primary Resource Concern (Tier 1): " + primaryLabel);
  if (secondaryLabels.length > 0) {
    lines.push("Client Secondary Resource Concern(s) (Tier 2): " + secondaryLabels.join(", "));
  }
  var landUseMap = (typeof FISCAL_YEAR_CONFIG !== "undefined") ? (FISCAL_YEAR_CONFIG.landUseDesignations || FISCAL_YEAR_CONFIG.habitatSystems) : {};
  var landUseLabel = (activeHabitatFilter !== "ALL" && landUseMap && landUseMap[activeHabitatFilter]) ? landUseMap[activeHabitatFilter].label : "All NRCS Land Uses (Unfiltered)";
  lines.push("Selected NRCS Land Use (Tier 3): " + landUseLabel);
  lines.push("");
  if (stepHistory.length > 0) {
    lines.push("DECISION PATHWAY:");
    stepHistory.forEach(function (h, i) {
      lines.push("  Step " + (i + 1) + ": " + h.questionTitle + " -> " + h.chosenLabel);
    });
    lines.push("");
  }

  if (node.type === "result") {
    lines.push("RECOMMENDED PAYMENT SCENARIO:");
    lines.push("  " + node.title);
    lines.push("  Criteria: " + node.criteria);
    if (node.techSpec) lines.push("  State Technical Guardrail: " + node.techSpec);
    if (node.stateNote) lines.push("  State Cost-List Note: " + node.stateNote);

    var checked = document.querySelectorAll(".rc-support-checkbox:checked");
    if (checked.length > 0 && practice.supportingPractices) {
      lines.push("");
      lines.push("SELECTED COMPANION / SUPPORTING PRACTICES:");
      checked.forEach(function (cb) {
        var grp = cb.value;
        var list = practice.supportingPractices[grp] || [];
        lines.push("  - " + grp + ": " + list.join(", "));
      });
    }

    if (node.om) {
      lines.push("");
      lines.push("OPERATION & MAINTENANCE (O&M):");
      lines.push("  " + node.om);
    }
  } else if (node.type === "stop") {
    lines.push("OUTCOME: " + node.title);
    lines.push("  " + node.text);
    lines.push("  Recommended Action: " + node.action);
  }

  var summaryText = lines.join("\n");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(summaryText).then(function () {
      var btn = document.getElementById("copy-summary-btn");
      if (btn) {
        var orig = btn.innerHTML;
        btn.innerHTML = "&#9989; Copied to Clipboard!";
        setTimeout(function () { btn.innerHTML = orig; }, 2000);
      }
    });
  } else {
    alert(summaryText);
  }
}

function renderCurrentNode() {
  var practice = PRACTICES[currentPracticeCode];
  var node = practice.nodes[currentNodeId];

  document.getElementById("btn-undo").disabled = stepHistory.length === 0;

  var activeCapp = practice.cappCode || null;
  stepHistory.forEach(function (h) {
    if (h.cappCode) activeCapp = h.cappCode;
  });

  var historyEl = document.getElementById("flow-history");
  historyEl.innerHTML = stepHistory
    .map(function (h, i) {
      return '<div class="history-item"><strong>Step ' + (i + 1) + ':</strong> ' + h.questionTitle + ' &rarr; <em>' + h.chosenLabel + '</em></div>';
    })
    .join("");
  var yellowDiamondIcon = '<span style="display:inline-block; width:9px; height:9px; background:#f59e0b; border:1px solid #b45309; transform:rotate(45deg); margin-right:6px; vertical-align:middle;"></span>';

  var activeCappPillHtml = activeCapp
    ? '<div style="display:inline-block; margin-bottom:8px; padding:4px 10px; background:#fef3c7; color:#92400e; border:1px solid #f59e0b; border-radius:999px; font-size:0.78rem; font-weight:700;">' + yellowDiamondIcon + 'Active FY27 CAPP Narrative: ' + activeCapp + '</div><br>'
    : '';
    var actionButtonsHtml =
    '<div class="no-print-actions" style="display:flex; flex-wrap:wrap; gap:10px; margin-top:14px;">' +
      '<button class="print-btn" type="button" onclick="window.print()" style="margin-top:0; padding:10px 18px; background-color:#14532d; color:#ffffff; border:none; border-radius:6px; font-size:0.95rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">&#128424; Print Plan Summary</button>' +
      '<button id="copy-summary-btn" class="print-btn" type="button" onclick="copyPlanSummary()" style="margin-top:0; padding:10px 18px; background-color:#1e3a8a; color:#ffffff; border:none; border-radius:6px; font-size:0.95rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">&#128203; Copy Plan Summary</button>' +
    '</div>';

  var qEl = document.getElementById("current-question");

  if (node.type === "gate") {
    qEl.innerHTML =
      '<div class="node-card node-gate">' +
        '<span class="badge-black-diamond">&#9670; PRE-CONDITION GATE</span>' +
        '<h3 style="display:block; font-size:1.08rem; font-weight:700; color:#111827; margin:8px 0 6px 0;">' + node.title + '</h3>' +
        '<p>' + node.text + '</p>' +
        '<div id="node-options-container" class="option-list"></div>' +
      '</div>';

    var gateContainer = document.getElementById("node-options-container");
    node.options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = opt.label;
      btn.onclick = function () { selectOption(opt.label, opt.next, opt.cappCode); };
      gateContainer.appendChild(btn);
    });
  } else if (node.type === "stop") {
    qEl.innerHTML =
      '<div class="node-card node-stop">' +
        '<span class="badge-red-hexagon">&#128721; STOP / ALTERNATE CPS</span>' +
        '<h3 style="display:block; font-size:1.08rem; font-weight:700; color:#111827; margin:8px 0 6px 0;">' + node.title + '</h3>' +
        '<p>' + node.text + '</p>' +
        '<div class="action-box">Recommended Action: ' + node.action + '</div>' +
        actionButtonsHtml +
      '</div>';
  } else if (node.type === "capp" || node.type === "question") {
    qEl.innerHTML =
      '<div class="node-card node-question">' +
        '<span class="badge-yellow-diamond">' + yellowDiamondIcon + 'CAPP NARRATIVE SELECTION</span>' +
        '<h3 style="display:block; font-size:1.08rem; font-weight:700; color:#111827; margin:8px 0 6px 0;">' + node.title + '</h3>' +
        '<p>' + node.text + '</p>' +
        '<div id="node-options-container" class="option-list"></div>' +
      '</div>';

    var cappContainer = document.getElementById("node-options-container");
    node.options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = opt.label;
      btn.onclick = function () { selectOption(opt.label, opt.next, opt.cappCode); };
      cappContainer.appendChild(btn);
    });
  } else if (node.type === "scenario_gate") {
    qEl.innerHTML =
      '<div class="node-card node-scenario-gate" style="border-left: 6px solid #1d4ed8;">' +
        activeCappPillHtml +
        '<span class="badge-blue-diamond" style="display:inline-block; background:#dbeafe; color:#1e40af; border:1px solid #93c5fd; padding:3px 10px; border-radius:999px; font-size:0.75rem; font-weight:800; letter-spacing:0.03em;">&#128311; PAYMENT SCENARIO GATE</span>' +
        '<h3 style="display:block; font-size:1.08rem; font-weight:700; color:#111827; margin:8px 0 6px 0;">' + node.title + '</h3>' +
        '<p>' + node.text + '</p>' +
        '<div id="node-options-container" class="option-list"></div>' +
      '</div>';

    var sgContainer = document.getElementById("node-options-container");
    node.options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = opt.label;
      btn.onclick = function () { selectOption(opt.label, opt.next, opt.cappCode); };
      sgContainer.appendChild(btn);
    });
  } else if (node.type === "result") {
      var supportingHtml = "";
    if (practice.supportingPractices) {
      var companionGroups = Object.keys(practice.supportingPractices).filter(function (g) {
        return !/Alternatives$/i.test(g.trim());
      });
      if (companionGroups.length > 0) {
        supportingHtml =
          '<div class="supporting-box" style="border: 2px solid #0284c7; background: #f0f9ff; margin-top:12px;">' +
            '<div id="supporting-checklist-controls">' +
              '<h4 style="color:#0369a1; margin-bottom:8px;">&#128309; Site Implementation Needs &amp; Supporting Practices (Check all required to support CPS ' + practice.code + ')</h4>' +
              '<div id="supporting-checkbox-list"></div>' +
            '</div>' +
            '<div id="selected-supporting-output" style="margin-top:8px; font-size:0.86rem;">' +
              '<em style="color:#4b5563;">No supporting practices selected. Primary practice alone is sufficient.</em>' +
            '</div>' +
          '</div>';
      }
    }
    var techSpecHtml = node.techSpec
      ? '<div style="margin-top:10px; padding:10px 12px; background:#f3e8ff; border-left:4px solid #7e22ce; border-radius:4px; font-size:0.88rem; color:#581c87;"><strong>&#128208; ' + node.techSpec + '</strong></div>'
      : '';

    var stateNoteHtml = node.stateNote
      ? '<div style="margin-top:10px; padding:10px 12px; background:#fefce8; border-left:4px solid #ca8a04; border-radius:4px; font-size:0.88rem; color:#854d0e;"><strong>&#128204; ' + node.stateNote + '</strong></div>'
      : '';

    var omHtml = node.om
      ? '<div class="om-box" style="margin-top:14px;"><strong>Operation &amp; Maintenance (O&amp;M):</strong> ' + node.om + '</div>'
      : '';

    qEl.innerHTML =
      '<div class="node-card node-result">' +
        activeCappPillHtml +
        '<span class="badge-green-result">&#9989; RECOMMENDED PAYMENT SCENARIO</span>' +
        '<h3 style="display:block; font-size:1.08rem; font-weight:700; color:#111827; margin:8px 0 6px 0;">' + node.title + '</h3>' +
        '<p><strong>Criteria:</strong> ' + node.criteria + '</p>' +
        techSpecHtml +
        stateNoteHtml +
        supportingHtml +
        omHtml +
        actionButtonsHtml +
      '</div>';

       if (practice.supportingPractices) {
      var cbList = document.getElementById("supporting-checkbox-list");
      if (cbList) {
        Object.keys(practice.supportingPractices)
          .filter(function (groupName) { return !/Alternatives$/i.test(groupName.trim()); })
          .forEach(function (groupName) {
            var lbl = document.createElement("label");
            lbl.style.cssText = "display:flex; align-items:flex-start; gap:8px; margin-bottom:6px; cursor:pointer; font-weight:500;";
            var cb = document.createElement("input");
            cb.type = "checkbox";
            cb.className = "rc-support-checkbox";
            cb.value = groupName;
            cb.style.cssText = "margin-top:4px; transform:scale(1.15);";
            cb.onchange = updateSupportingChecklist;
            var span = document.createElement("span");
            span.innerHTML = "Secondary <strong>" + groupName + "</strong> concerns on site?";
            lbl.appendChild(cb);
            lbl.appendChild(span);
            cbList.appendChild(lbl);
          });
      }
    }
  }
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

