// data-capp.js
// Annual Financial Assistance / Program Cycle: NRCS Conservation Activity Practice Payment (CAPP) Narratives
// Update this file independently when annual CAPP narrative codes or definitions are revised.

const CAPP_CATALOG = {
  fiscalYear: "FY27",
  narratives: {
    "390": {
      defaultCapp: null,
      codes: {
        "00N": "Basic Riparian Cover (Narrow strip: >= 2.5x stream width or 35 ft)",
        "01N": "Fish & Wildlife Design (Wide strip, diverse native grasses/forbs)",
        "02N / 03N": "Increase Width of Existing Riparian Herbaceous Cover"
      }
    },
    "420": {
      defaultCapp: null,
      codes: {
        "00N": "Full Habitat Establishment (Plant herbaceous/shrub cover >= 50% potential)",
        "01N": "Habitat Augmentation / Interplanting (Address missing life-need)"
      }
    },
    "422": {
      defaultCapp: null,
      codes: {
        "00N": "Wildlife Hedgerow (Woody linear cover, >= 1 woody row)",
        "01N": "Beetle Bank (Raised linear mound for beneficial insects)",
        "02N": "Hedgerow Screen (Woody plants &/or tall grasses >= 3 ft)"
      }
    },
    "643": {
      defaultCapp: null,
      codes: {
        "00N": "Ecological Community Restoration (Micro-topography)",
        "01N": "Stream & Floodplain Restoration (Low-tech structures)",
        "02N": "Oyster Reef Restoration (Shallow subtidal, without harvest)"
      }
    },
    "645": {
      defaultCapp: null,
      codes: {
        "00N": "Standard Mgmt (Enable movement & provide food/cover to meet minimum WHEG)",
        "01N": "High Enhancement (Exceed & improve upon WHEG even if baseline already passes)"
      }
    },
    "646": {
      defaultCapp: "00N",
      codes: {
        "00N": "Seasonal Water Level Management for Wildlife & Fish Habitat"
      }
    },
    "647": {
      defaultCapp: "00N",
      codes: {
        "00N": "Early Successional Habitat Development & Maintenance via Disturbance"
      }
    },
    "649": {
      defaultCapp: "00N",
      codes: {
        "00N": "Installation or Retrofit of Wildlife Habitat & Passage Structures"
      }
    },
    "657": {
      defaultCapp: null,
      codes: {
        "00N": "Standard Wetland Restoration (Mineral soils / general wetland)",
        "01N": "Organic Soil Wetland Restoration (Histosols / subsidence reversal)"
      }
    },
    "658": {
      defaultCapp: "00N",
      codes: {
        "00N": "Wetland Creation on Historically Non-Wetland Sites"
      }
    },
    "659": {
      defaultCapp: "00N",
      codes: {
        "00N": "Wetland Enhancement Beyond Original Natural Conditions"
      }
    }
  }
};
