/* TB Water — Tampa Bay tap water quality data
   Source: EWG Tap Water Database (ewg.org/tapwater), EWG's 2026 data set (testing 2023–2025),
   read 2026-12-28 and 2026-12-29; each utility links to its live EWG report for the authoritative version.
   DO NOT edit numbers by hand — refresh from EWG instead. */
window.TB_WATER_DATA = {
  source: {
    label: "EWG Tap Water Database",
    period: "Utility water testing data from 2023–2025, as published in EWG's Tap Water Database (2026 data set), compiled from Florida DEP and U.S. EPA records.",
    compliance: "For the latest quarter assessed by the U.S. EPA (January 2026 – March 2026), tap water provided by this utility was in compliance with federal health-based drinking water standards. Legal doesn’t always mean ideal — the levels below are compared against EWG’s stricter health guidelines.",
    period2026: "Utility water testing data from 2023–2025, as published in EWG's Tap Water Database (2026 data set), compiled from Florida DEP and U.S. EPA records.",
    compliance2026: "For the latest quarter assessed by the U.S. EPA (January 2026 – March 2026), tap water provided by this utility was in compliance with federal health-based drinking water standards. Legal doesn’t always mean ideal — the levels below are compared against EWG’s stricter health guidelines.",
    violation2026: "EWG lists this utility in serious violation of federal health-based drinking water standards for the latest quarter assessed by the U.S. EPA (January 2026 – March 2026). The levels below are compared against EWG’s stricter health guidelines."
  },
  utilities: {
    pinellas: {
      name: "Pinellas County Utilities", pws: "FL6521405", pop: "506,353", set: 2026, violation: true,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.267 ppb", legal: "10 ppb", times: "67", guideline: "0.004 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "6.71 ppb", legal: null, times: "112", guideline: "0.06 ppb" },
        { name: "Cadmium", effect: "Harm to the kidney", level: "1.67 ppb", legal: "5 ppb", times: "42", guideline: "0.04 ppb" },
        { name: "Chlorate", effect: "Harm to the thyroid", level: "542.5 ppb", legal: null, times: "2.6", guideline: "210 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "33.8 ppb", legal: null, times: "84", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0713 ppb", legal: null, times: "3.6", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "10.1 ppb", legal: null, times: "337", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "1.83 ppb", legal: null, times: "18", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "19.3 ppb", legal: null, times: "96", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "24.1 ppb", legal: "60 ppb", times: "241", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "29.1 ppb", legal: null, times: "486", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.70 pCi/L", legal: "5 pCi/L", times: "34", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "36.7 ppb", legal: "80 ppb", times: "244", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "10.3 ppb", legal: null, times: "103", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "17.9 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "14.7 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Bromoform", level: "0.0400 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Chromium (total)", level: "3.50 ppb", legal: "100 ppb", guideline: null },
        { name: "Fluoride", level: "0.625 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "2.85 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "1.36 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "2.66 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.115 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Nitrite", level: "0.0150 ppm", legal: "1 ppm", guideline: null },
        { name: "Strontium", level: "0.348 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.15 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "0.484 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    tampa: {
      name: "City of Tampa Water Department", pws: "FL6290327", pop: "733,886", set: 2026,
      exceed: [
        { name: "Bromate", effect: "Cancer", level: "3.59 ppb", legal: "10 ppb", times: "36", guideline: "0.1 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "4.64 ppb", legal: null, times: "77", guideline: "0.06 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "6.06 ppb", legal: null, times: "15", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0769 ppb", legal: null, times: "3.8", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "1.45 ppb", legal: null, times: "48", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "3.00 ppb", legal: null, times: "30", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "12.2 ppb", legal: null, times: "61", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "17.2 ppb", legal: "60 ppb", times: "172", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "15.3 ppb", legal: null, times: "254", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.317 ppm", legal: "10 ppm", times: "2.3", guideline: "0.14 ppm" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "1.48 ppt", legal: "10 ppt", times: "1,475", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "3.39 ppt", legal: "4 ppt (proposed)", times: "11", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "1.13 ppt", legal: "4 ppt (proposed)", times: "13", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.30 pCi/L", legal: "5 pCi/L", times: "6", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "14.0 ppb", legal: "80 ppb", times: "93", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "1.23 ppb", legal: null, times: "12", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Barium", level: "13.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Bromoform", level: "0.306 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Fluoride", level: "0.583 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.397 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "1.23 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "1.12 ppb", legal: null, guideline: "53 ppb" },
        { name: "PFBS (forever chemical)", level: "4.41 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "3.04 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHpA (forever chemical)", level: "0.488 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "4.40 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "6.54 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.205 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.46 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "0.0581 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    stpete: {
      name: "City of St. Petersburg", pws: "FL6521715", pop: "349,979", set: 2026,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "4.92 ppb", legal: null, times: "82", guideline: "0.06 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "24.8 ppb", legal: null, times: "62", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0839 ppb", legal: null, times: "4.2", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "1.000 ppb", legal: null, times: "33", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "1.64 ppb", legal: null, times: "16", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "16.7 ppb", legal: null, times: "84", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "17.9 ppb", legal: "60 ppb", times: "179", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "22.5 ppb", legal: null, times: "375", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.393 ppm", legal: "10 ppm", times: "2.8", guideline: "0.14 ppm" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "19.8 ppb", legal: "80 ppb", times: "132", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "6.24 ppb", legal: null, times: "62", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "29.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "90.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Bromoform", level: "0.500 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Chlorate", level: "190.0 ppb", legal: null, guideline: "210 ppb" },
        { name: "Fluoride", level: "0.620 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "1.05 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "1.04 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "0.0467 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrite", level: "0.0467 ppm", legal: "1 ppm", guideline: null },
        { name: "PFPeA (forever chemical)", level: "0.775 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.287 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.479 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    hillssc: {
      name: "Hillsborough County (South-Central)", pws: "FL6290787", pop: "515,012", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.0667 ppb", legal: "10 ppb", times: "17", guideline: "0.004 ppb" },
        { name: "Bromate", effect: "Cancer", level: "1.51 ppb", legal: "10 ppb", times: "15", guideline: "0.1 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "4.25 ppb", legal: null, times: "71", guideline: "0.06 ppb" },
        { name: "Bromoform", effect: "Cancer", level: "1.05 ppb", legal: null, times: "2.1", guideline: "0.5 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "3.99 ppb", legal: null, times: "10", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0876 ppb", legal: null, times: "4.4", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "1.83 ppb", legal: null, times: "61", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "3.53 ppb", legal: null, times: "35", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "3.63 ppb", legal: null, times: "18", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "6.52 ppb", legal: "60 ppb", times: "65", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "8.10 ppb", legal: null, times: "135", guideline: "0.06 ppb" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "2.28 ppt", legal: "4 ppt (proposed)", times: "7.6", guideline: "0.3 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.41 pCi/L", legal: "5 pCi/L", times: "8.2", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "12.9 ppb", legal: "80 ppb", times: "86", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "0.255 ppb", legal: null, times: "2.6", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "1,4-Dioxane", level: "0.0163 ppb", legal: null, guideline: "0.35 ppb" },
        { name: "Aluminum", level: "6.67 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "19.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "213.3 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chlorite", level: "2.79 ppb", legal: "1,000 ppb", guideline: "50 ppb" },
        { name: "Fluoride", level: "0.699 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.492 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "0.649 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "0.166 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.221 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Nitrite", level: "0.00400 ppm", legal: "1 ppm", guideline: null },
        { name: "PFBS (forever chemical)", level: "2.19 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "2.36 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHpA (forever chemical)", level: "0.600 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "3.96 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "5.65 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Selenium", level: "1.000 ppb", legal: "50 ppb", guideline: "30 ppb" },
        { name: "Strontium", level: "1.09 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Tetrachloroethylene (perchloroethylene)", level: "0.0580 ppb", legal: "5 ppb", guideline: "0.06 ppb" },
        { name: "Uranium", level: "0.26 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "0.478 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    hillsnw: {
      name: "Hillsborough County (Northwest)", pws: "FL6290388", pop: "208,982", set: 2026,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "4.12 ppb", legal: null, times: "69", guideline: "0.06 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "30.3 ppb", legal: null, times: "76", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0690 ppb", legal: null, times: "3.5", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "0.910 ppb", legal: null, times: "30", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "1.03 ppb", legal: null, times: "10", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "12.6 ppb", legal: null, times: "63", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "25.2 ppb", legal: "60 ppb", times: "252", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "18.4 ppb", legal: null, times: "307", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.87 pCi/L", legal: "5 pCi/L", times: "17", guideline: "0.05 pCi/L" },
        { name: "Tetrachloroethylene (perchloroethylene)", effect: "Cancer", level: "0.133 ppb", legal: "5 ppb", times: "2.2", guideline: "0.06 ppb" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "35.7 ppb", legal: "80 ppb", times: "238", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "9.70 ppb", legal: null, times: "97", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Barium", level: "13.3 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Bromoform", level: "0.205 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Chlorate", level: "253.8 ppb", legal: null, guideline: "210 ppb" },
        { name: "Fluoride", level: "0.673 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "1.98 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "0.960 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "0.982 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.0530 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "PFHxA (forever chemical)", level: "0.375 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "0.938 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.305 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.312 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    pasco: {
      name: "Pasco County Regional (PCUD)", pws: "FL6511361", pop: "214,403", set: 2026, violation: true,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.400 ppb", legal: "10 ppb", times: "100", guideline: "0.004 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.108 ppb", legal: null, times: "5.4", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "0.890 ppb", legal: null, times: "30", guideline: "0.03 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "8.51 ppb", legal: "60 ppb", times: "85", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "10.9 ppb", legal: null, times: "181", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.322 ppm", legal: "10 ppm", times: "2.3", guideline: "0.14 ppm" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "1.24 ppt", legal: "4 ppt (proposed)", times: "4.1", guideline: "0.3 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.70 pCi/L", legal: "5 pCi/L", times: "14", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "16.5 ppb", legal: "80 ppb", times: "110", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "24.0 ppb", legal: null, times: "240", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "1,4-Dioxane", level: "0.00387 ppb", legal: null, guideline: "0.35 ppb" },
        { name: "Aluminum", level: "2.17 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "11.7 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Bromoform", level: "0.330 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Chlorate", level: "320.7 ppb", legal: null, guideline: "210 ppb" },
        { name: "Fluoride", level: "0.158 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "8.33 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrite", level: "0.00242 ppm", legal: "1 ppm", guideline: null },
        { name: "PFBS (forever chemical)", level: "1.54 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "0.553 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHpA (forever chemical)", level: "0.222 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "1.53 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "2.25 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.306 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.33 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "0.743 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    clearwater: {
      name: "Clearwater Water System", pws: "FL6520336", pop: "115,000", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "2.33 ppb", legal: "10 ppb", times: "583", guideline: "0.004 ppb" },
        { name: "Bromate", effect: "Cancer", level: "0.683 ppb", legal: "10 ppb", times: "6.8", guideline: "0.1 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "6.71 ppb", legal: null, times: "112", guideline: "0.06 ppb" },
        { name: "Cadmium", effect: "Harm to the kidney", level: "1.67 ppb", legal: "5 ppb", times: "42", guideline: "0.04 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "33.8 ppb", legal: null, times: "84", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0525 ppb", legal: null, times: "2.6", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "10.1 ppb", legal: null, times: "337", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "1.83 ppb", legal: null, times: "18", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "19.3 ppb", legal: null, times: "96", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "22.7 ppb", legal: "60 ppb", times: "227", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "33.4 ppb", legal: null, times: "556", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.91 pCi/L", legal: "5 pCi/L", times: "18", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "46.7 ppb", legal: "80 ppb", times: "311", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "10.3 ppb", legal: null, times: "103", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "1.52 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "12.3 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Benzo[a]pyrene", level: "0.00373 ppb", legal: "0.2 ppb", guideline: "0.007 ppb" },
        { name: "Bromoform", level: "0.0400 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Chlorate", level: "281.2 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chromium (total)", level: "3.50 ppb", legal: "100 ppb", guideline: null },
        { name: "Di(2-ethylhexyl) phthalate", level: "0.168 ppb", legal: "6 ppb", guideline: "3 ppb" },
        { name: "Fluoride", level: "0.452 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "5.08 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "1.36 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "2.66 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.162 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Nitrite", level: "0.0150 ppm", legal: "1 ppm", guideline: null },
        { name: "PFBS (forever chemical)", level: "0.107 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFOS (a “forever chemical”)", level: "0.211 ppt", legal: "4 ppt (proposed)", guideline: "0.3 ppt" },
        { name: "PFPeA (forever chemical)", level: "0.679 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.304 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.02 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "0.208 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    tarpon: {
      name: "Tarpon Springs Water System", pws: "FL6521784", pop: "28,875", set: 2026,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "0.988 ppb", legal: null, times: "16", guideline: "0.06 ppb" },
        { name: "Bromoform", effect: "Cancer", level: "6.30 ppb", legal: null, times: "13", guideline: "0.5 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.166 ppb", legal: null, times: "8.3", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "1.55 ppb", legal: null, times: "52", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "3.60 ppb", legal: null, times: "36", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "1.26 ppb", legal: "60 ppb", times: "13", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "11.3 ppb", legal: null, times: "188", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.375 ppm", legal: "10 ppm", times: "2.7", guideline: "0.14 ppm" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "5.20 ppt", legal: "10 ppt", times: "5,200", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "23.4 ppt", legal: "4 ppt (proposed)", times: "78", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "6.50 ppt", legal: "4 ppt (proposed)", times: "72", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.80 pCi/L", legal: "5 pCi/L", times: "36", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "6.41 ppb", legal: "80 ppb", times: "43", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "0.674 ppb", legal: null, times: "6.7", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "1,4-Dioxane", level: "0.0355 ppb", legal: null, guideline: "0.35 ppb" },
        { name: "Barium", level: "8.00 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "230.5 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chloroform", level: "0.106 ppb", legal: null, guideline: "0.4 ppb" },
        { name: "Chromium (total)", level: "0.550 ppb", legal: "100 ppb", guideline: null },
        { name: "Dichloroacetic acid", level: "0.355 ppb", legal: null, guideline: "0.2 ppb" },
        { name: "Fluoride", level: "0.476 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "1.02 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monochloroacetic acid", level: "0.224 ppb", legal: null, guideline: "53 ppb" },
        { name: "PFBS (forever chemical)", level: "6.55 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "5.82 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHpA (forever chemical)", level: "2.47 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "3.67 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "5.03 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Selenium", level: "1.000 ppb", legal: "50 ppb", guideline: "30 ppb" },
        { name: "Strontium", level: "0.293 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.84 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "4.31 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    npr: {
      name: "New Port Richey Water Department", pws: "FL6511255", pop: "33,000", set: 2026,
      exceed: [
        { name: "Bromate", effect: "Cancer", level: "0.731 ppb", legal: "10 ppb", times: "7.3", guideline: "0.1 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "3.43 ppb", legal: null, times: "57", guideline: "0.06 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "28.5 ppb", legal: null, times: "71", guideline: "0.4 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "0.909 ppb", legal: null, times: "30", guideline: "0.03 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "13.1 ppb", legal: null, times: "66", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "21.0 ppb", legal: "60 ppb", times: "210", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "22.9 ppb", legal: null, times: "382", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.42 pCi/L", legal: "5 pCi/L", times: "28", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "30.6 ppb", legal: "80 ppb", times: "204", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "11.5 ppb", legal: null, times: "115", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "4.00 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "17.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Bromoform", level: "0.0102 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Chlorate", level: "392.3 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chlorite", level: "2.79 ppb", legal: "1,000 ppb", guideline: "50 ppb" },
        { name: "Chromium (hexavalent)", level: "0.00800 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Dibromochloromethane", level: "0.147 ppb", legal: null, guideline: "0.1 ppb" },
        { name: "Fluoride", level: "0.645 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "4.81 ppb", legal: null, guideline: "100 ppb" },
        { name: "Mercury (inorganic)", level: "0.800 ppb", legal: "2 ppb", guideline: "1.2 ppb" },
        { name: "Monobromoacetic acid", level: "0.443 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "0.607 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.0564 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Nitrite", level: "0.00400 ppm", legal: "1 ppm", guideline: null },
        { name: "Selenium", level: "1.000 ppb", legal: "50 ppb", guideline: "30 ppb" },
        { name: "Strontium", level: "0.387 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.26 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "0.300 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    dunedin: {
      name: "Dunedin Water System", pws: "FL6520486", pop: "46,161", set: 2026, violation: true,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "1.60 ppb", legal: "10 ppb", times: "400", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "5.33 ppb", legal: "60 ppb", times: "53", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "22.2 ppb", legal: null, times: "370", guideline: "0.06 ppb" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "34.7 ppb", legal: "80 ppb", times: "231", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "8.80 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "184.0 ppb", legal: null, guideline: "210 ppb" },
        { name: "Fluoride", level: "0.636 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "1.42 ppb", legal: null, guideline: "100 ppb" },
        { name: "Strontium", level: "0.0966 ppb", legal: null, guideline: "1,500 ppb" }
      ]
    },
    pinellaspark: {
      name: "Pinellas Park Water Department", pws: "FL6521406", pop: "48,939", set: 2026, violation: true,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "5.20 ppb", legal: null, times: "87", guideline: "0.06 ppb" },
        { name: "Chlorate", effect: "Harm to the thyroid", level: "446.3 ppb", legal: null, times: "2.1", guideline: "210 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "22.8 ppb", legal: null, times: "57", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0580 ppb", legal: null, times: "2.9", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "1.14 ppb", legal: null, times: "38", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "2.73 ppb", legal: null, times: "27", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "9.93 ppb", legal: null, times: "50", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "26.6 ppb", legal: "60 ppb", times: "266", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "27.2 ppb", legal: null, times: "453", guideline: "0.06 ppb" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "41.3 ppb", legal: "80 ppb", times: "275", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "6.00 ppb", legal: null, times: "60", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Bromoform", level: "0.260 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Manganese", level: "3.10 ppb", legal: null, guideline: "100 ppb" },
        { name: "PFHxA (forever chemical)", level: "1.03 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "2.43 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.411 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.441 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    oldsmar: {
      name: "Oldsmar Water System", pws: "FL6521417", pop: "14,898", set: 2026,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "3.60 ppb", legal: null, times: "60", guideline: "0.06 ppb" },
        { name: "Bromoform", effect: "Cancer", level: "23.1 ppb", legal: null, times: "46", guideline: "0.5 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0839 ppb", legal: null, times: "4.2", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "4.14 ppb", legal: null, times: "138", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "12.2 ppb", legal: null, times: "122", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "0.500 ppb", legal: null, times: "2.5", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "7.33 ppb", legal: "60 ppb", times: "73", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "11.6 ppb", legal: null, times: "193", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.393 ppm", legal: "10 ppm", times: "2.8", guideline: "0.14 ppm" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.63 pCi/L", legal: "5 pCi/L", times: "13", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "39.2 ppb", legal: "80 ppb", times: "261", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "0.415 ppb", legal: null, times: "4.2", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "118.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "3.40 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "310.0 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chloroform", level: "0.510 ppb", legal: null, guideline: "0.4 ppb" },
        { name: "Di(2-ethylhexyl) phthalate", level: "0.117 ppb", legal: "6 ppb", guideline: "3 ppb" },
        { name: "Fluoride", level: "0.610 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.520 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "1.03 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "0.0467 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrite", level: "0.0467 ppm", legal: "1 ppm", guideline: null },
        { name: "PFPeA (forever chemical)", level: "0.775 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.0695 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.479 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    manatee: {
      name: "Manatee County Utilities", pws: "FL6411132", pop: "347,800", set: 2026,
      exceed: [
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0615 ppb", legal: null, times: "3.1", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "28.4 ppb", legal: "60 ppb", times: "284", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "61.7 ppb", legal: null, times: "1,029", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.51 pCi/L", legal: "5 pCi/L", times: "10", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "36.0 ppb", legal: "80 ppb", times: "240", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "64.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Atrazine", level: "0.0210 ppb", legal: "3 ppb", guideline: "0.1 ppb" },
        { name: "Barium", level: "14.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "276.3 ppb", legal: null, guideline: "210 ppb" },
        { name: "Fluoride", level: "0.230 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "6.59 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.260 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Strontium", level: "1.91 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "1.78 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    sarasotaco: {
      name: "Sarasota County Utilities", pws: "FL6581591", pop: "272,267", set: 2026,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "13.7 ppb", legal: null, times: "228", guideline: "0.06 ppb" },
        { name: "Bromoform", effect: "Cancer", level: "3.56 ppb", legal: null, times: "7.1", guideline: "0.5 ppb" },
        { name: "Chlorate", effect: "Harm to the thyroid", level: "471.8 ppb", legal: null, times: "2.2", guideline: "210 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "23.5 ppb", legal: null, times: "59", guideline: "0.4 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "2.81 ppb", legal: null, times: "94", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "7.20 ppb", legal: null, times: "72", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "16.2 ppb", legal: null, times: "81", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "27.4 ppb", legal: "60 ppb", times: "274", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "42.4 ppb", legal: null, times: "706", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.57 pCi/L", legal: "5 pCi/L", times: "11", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "47.9 ppb", legal: "80 ppb", times: "319", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "7.26 ppb", legal: null, times: "73", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "63.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Atrazine", level: "0.0210 ppb", legal: "3 ppb", guideline: "0.1 ppb" },
        { name: "Barium", level: "14.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chromium (hexavalent)", level: "0.0356 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Di(2-ethylhexyl) phthalate", level: "0.124 ppb", legal: "6 ppb", guideline: "3 ppb" },
        { name: "Fluoride", level: "0.233 ppm", legal: "4 ppm", guideline: null },
        { name: "Hexachlorocyclopentadiene", level: "0.00763 ppb", legal: "50 ppb", guideline: "2 ppb" },
        { name: "Manganese", level: "6.42 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "0.204 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "1.09 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.241 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Nitrite", level: "0.000889 ppm", legal: "1 ppm", guideline: null },
        { name: "PFBS (forever chemical)", level: "1.88 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "1.74 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "3.47 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.863 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    lakeland: {
      name: "City of Lakeland", pws: "FL6531014", pop: "193,297", set: 2026,
      exceed: [
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0704 ppb", legal: null, times: "3.5", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "17.5 ppb", legal: "60 ppb", times: "175", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "32.0 ppb", legal: null, times: "533", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.45 pCi/L", legal: "5 pCi/L", times: "9", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "36.5 ppb", legal: "80 ppb", times: "243", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "1,4-Dioxane", level: "0.0645 ppb", legal: null, guideline: "0.35 ppb" },
        { name: "Aluminum", level: "10.5 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "4.40 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "9.68 ppb", legal: null, guideline: "210 ppb" },
        { name: "Fluoride", level: "0.640 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.247 ppb", legal: null, guideline: "100 ppb" },
        { name: "Strontium", level: "0.152 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.02 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "0.249 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    winterhaven: {
      name: "Winter Haven Water Department", pws: "FL6531992", pop: "87,537", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.189 ppb", legal: "10 ppb", times: "47", guideline: "0.004 ppb" },
        { name: "Chlorate", effect: "Harm to the thyroid", level: "700.6 ppb", legal: null, times: "3.3", guideline: "210 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "29.2 ppb", legal: "60 ppb", times: "292", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "47.7 ppb", legal: null, times: "795", guideline: "0.06 ppb" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "0.667 ppt", legal: "10 ppt", times: "667", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "1.20 ppt", legal: "4 ppt (proposed)", times: "4", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "0.644 ppt", legal: "4 ppt (proposed)", times: "7.2", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.86 pCi/L", legal: "5 pCi/L", times: "17", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "46.6 ppb", legal: "80 ppb", times: "310", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "0.833 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "15.4 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chromium (hexavalent)", level: "0.0142 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Dalapon", level: "0.144 ppb", legal: "200 ppb", guideline: null },
        { name: "Fluoride", level: "0.611 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "1.92 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.0293 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "PFBS (forever chemical)", level: "0.506 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "Strontium", level: "0.137 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.588 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    ouc: {
      name: "Orlando Utilities Commission", pws: "FL3480962", pop: "536,466", set: 2026,
      exceed: [
        { name: "Bromate", effect: "Cancer", level: "3.41 ppb", legal: "10 ppb", times: "34", guideline: "0.1 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0456 ppb", legal: null, times: "2.3", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "23.7 ppb", legal: "60 ppb", times: "237", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "32.7 ppb", legal: null, times: "544", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.37 pCi/L", legal: "5 pCi/L", times: "7.4", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "49.1 ppb", legal: "80 ppb", times: "327", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "2-propen-1-ol", level: "0.181 ppb", legal: null, guideline: null },
        { name: "Barium", level: "20.6 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Fluoride", level: "0.733 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.697 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.0505 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Quinoline", level: "0.00157 ppb", legal: null, guideline: null },
        { name: "Strontium", level: "0.535 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.0154 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    toho: {
      name: "Toho Water Authority (Kissimmee)", pws: "FL3490751", pop: "110,102", set: 2026,
      exceed: [
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "23.8 ppb", legal: "60 ppb", times: "238", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "32.9 ppb", legal: null, times: "548", guideline: "0.06 ppb" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "40.2 ppb", legal: "80 ppb", times: "268", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "13.7 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "269.7 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chromium (hexavalent)", level: "0.00708 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Fluoride", level: "0.244 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.698 ppb", legal: null, guideline: "100 ppb" },
        { name: "Strontium", level: "0.558 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.0833 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    hernando: {
      name: "Hernando County Utilities", pws: "FL6277059", pop: "145,204", set: 2026, violation: true,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.345 ppb", legal: "10 ppb", times: "86", guideline: "0.004 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.668 ppb", legal: null, times: "33", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "4.53 ppb", legal: "60 ppb", times: "45", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "3.92 ppb", legal: null, times: "65", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.964 ppm", legal: "10 ppm", times: "6.9", guideline: "0.14 ppm" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "0.150 ppt", legal: "10 ppt", times: "150", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "2.53 ppt", legal: "4 ppt (proposed)", times: "8.4", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "0.382 ppt", legal: "4 ppt (proposed)", times: "4.2", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.83 pCi/L", legal: "5 pCi/L", times: "17", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "9.20 ppb", legal: "80 ppb", times: "61", guideline: "0.15 ppb" },
        { name: "Uranium", effect: "Cancer", level: "1.93 pCi/L", legal: "20 pCi/L", times: "4.5", guideline: "0.43 pCi/L" }
      ],
      other: [
        { name: "Barium", level: "3.44 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "201.5 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chromium (total)", level: "0.0727 ppb", legal: "100 ppb", guideline: null },
        { name: "Manganese", level: "0.404 ppb", legal: null, guideline: "100 ppb" },
        { name: "PFBS (forever chemical)", level: "3.01 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "0.373 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "1.39 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.205 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "2.61 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    plantcity: {
      name: "City of Plant City Utility", pws: "FL6290323", pop: "42,536", set: 2026,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "13.6 ppb", legal: null, times: "226", guideline: "0.06 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "42.7 ppb", legal: null, times: "107", guideline: "0.4 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "0.776 ppb", legal: null, times: "26", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "3.46 ppb", legal: null, times: "35", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "14.9 ppb", legal: null, times: "74", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "34.8 ppb", legal: "60 ppb", times: "348", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "38.5 ppb", legal: null, times: "641", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.97 pCi/L", legal: "5 pCi/L", times: "19", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "59.8 ppb", legal: "80 ppb", times: "399", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "16.5 ppb", legal: null, times: "165", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "1-Butanol", level: "0.321 ppb", legal: null, guideline: null },
        { name: "Barium", level: "9.86 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "375.3 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chromium (hexavalent)", level: "0.00194 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Chromium (total)", level: "3.70 ppb", legal: "100 ppb", guideline: null },
        { name: "Fluoride", level: "0.476 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "8.19 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "2.30 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "0.319 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.0369 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Strontium", level: "0.199 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.03 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" }
      ]
    },
    temple: {
      name: "City of Temple Terrace Utility", pws: "FL6291791", pop: "31,250", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "1.65 ppb", legal: "10 ppb", times: "413", guideline: "0.004 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "11.3 ppb", legal: null, times: "188", guideline: "0.06 ppb" },
        { name: "Bromoform", effect: "Cancer", level: "2.15 ppb", legal: null, times: "4.3", guideline: "0.5 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "10.6 ppb", legal: null, times: "27", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.360 ppb", legal: null, times: "18", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "3.13 ppb", legal: null, times: "104", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "10.6 ppb", legal: null, times: "106", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "4.49 ppb", legal: null, times: "22", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "10.9 ppb", legal: "60 ppb", times: "109", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "18.6 ppb", legal: null, times: "309", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "1.49 ppm", legal: "10 ppm", times: "11", guideline: "0.14 ppm" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "8.40 ppt", legal: "10 ppt", times: "8,400", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "18.5 ppt", legal: "4 ppt (proposed)", times: "62", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "8.63 ppt", legal: "4 ppt (proposed)", times: "96", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "2.20 pCi/L", legal: "5 pCi/L", times: "44", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "34.7 ppb", legal: "80 ppb", times: "231", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "2.65 ppb", legal: null, times: "26", guideline: "0.1 ppb" },
        { name: "Uranium", effect: "Cancer", level: "3.85 pCi/L", legal: "20 pCi/L", times: "9", guideline: "0.43 pCi/L" }
      ],
      other: [
        { name: "Barium", level: "17.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "73.7 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chromium (total)", level: "0.250 ppb", legal: "100 ppb", guideline: null },
        { name: "Fluoride", level: "0.627 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.625 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "0.503 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "0.161 ppb", legal: null, guideline: "53 ppb" },
        { name: "PFBS (forever chemical)", level: "11.2 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "2.75 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHpA (forever chemical)", level: "2.58 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "5.18 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "6.65 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Selenium", level: "2.95 ppb", legal: "50 ppb", guideline: "30 ppb" },
        { name: "Strontium", level: "0.847 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Thallium", level: "0.150 ppb", legal: "2 ppb", guideline: "0.1 ppb" },
        { name: "Vanadium", level: "9.39 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    zephyrhills: {
      name: "City of Zephyrhills", pws: "FL6512020", pop: "29,117", set: 2026, violation: true,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.286 ppb", legal: "10 ppb", times: "71", guideline: "0.004 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "1.18 ppb", legal: null, times: "59", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "1.79 ppb", legal: "60 ppb", times: "18", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "1.41 ppb", legal: null, times: "24", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "1.93 ppm", legal: "10 ppm", times: "14", guideline: "0.14 ppm" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "3.85 ppt", legal: "10 ppt", times: "3,850", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "6.39 ppt", legal: "4 ppt (proposed)", times: "21", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "1.35 ppt", legal: "4 ppt (proposed)", times: "15", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.91 pCi/L", legal: "5 pCi/L", times: "18", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "9.43 ppb", legal: "80 ppb", times: "63", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "1,4-Dioxane", level: "0.0106 ppb", legal: null, guideline: "0.35 ppb" },
        { name: "2-Methoxyethanol", level: "0.0486 ppb", legal: null, guideline: null },
        { name: "Barium", level: "5.57 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "58.0 ppb", legal: null, guideline: "210 ppb" },
        { name: "Cobalt", level: "0.0484 ppb", legal: null, guideline: "70 ppb" },
        { name: "Manganese", level: "11.9 ppb", legal: null, guideline: "100 ppb" },
        { name: "PFBS (forever chemical)", level: "2.94 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFHpA (forever chemical)", level: "0.429 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "1.52 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "3.15 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.483 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.43 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "4.87 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    dadecity: {
      name: "Dade City Water Department", pws: "FL6510424", pop: "15,561", set: 2026,
      exceed: [
        { name: "Dioxin (2,3,7,8-TCDD)", effect: "Cancer", level: "0.00200 ppt", legal: "0.03 ppt", times: "10", guideline: "0.0002 ppt" },
        { name: "Arsenic", effect: "Cancer", level: "0.900 ppb", legal: "10 ppb", times: "225", guideline: "0.004 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.505 ppb", legal: null, times: "25", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "1.62 ppb", legal: "60 ppb", times: "16", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "2.89 ppb", legal: null, times: "48", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "1.88 ppm", legal: "10 ppm", times: "13", guideline: "0.14 ppm" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "4.60 ppt", legal: "4 ppt (proposed)", times: "15", guideline: "0.3 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.30 pCi/L", legal: "5 pCi/L", times: "6", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "8.82 ppb", legal: "80 ppb", times: "59", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "5.29 ppb", legal: null, guideline: "600 ppb" },
        { name: "Antimony", level: "0.167 ppb", legal: "6 ppb", guideline: "1 ppb" },
        { name: "Barium", level: "5.06 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Beryllium", level: "0.286 ppb", legal: "4 ppb", guideline: "1 ppb" },
        { name: "Chlorate", level: "111.1 ppb", legal: null, guideline: "210 ppb" },
        { name: "Cyanide", level: "6.00 ppb", legal: "200 ppb", guideline: null },
        { name: "Manganese", level: "0.480 ppb", legal: null, guideline: "100 ppb" },
        { name: "N-EtFOSAA (forever chemical)", level: "0.986 ppt", legal: null, guideline: "1 ppt" },
        { name: "Nitrite", level: "0.00426 ppm", legal: "1 ppm", guideline: null },
        { name: "PFBS (forever chemical)", level: "3.74 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "Strontium", level: "0.260 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.36 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "2.09 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    sanantonio: {
      name: "City of San Antonio Water Department", pws: "FL6510325", pop: "2,015", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "1.40 ppb", legal: "10 ppb", times: "350", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "3.90 ppb", legal: "60 ppb", times: "39", guideline: "0.1 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "1.84 ppm", legal: "10 ppm", times: "13", guideline: "0.14 ppm" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.47 pCi/L", legal: "5 pCi/L", times: "29", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "14.0 ppb", legal: "80 ppb", times: "93", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "6.95 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Selenium", level: "0.600 ppb", legal: "50 ppb", guideline: "30 ppb" }
      ]
    },
    hernandoeast: {
      name: "Hernando County Utilities (East)", pws: "FL6277060", pop: "9,483", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "1.68 ppb", legal: "10 ppb", times: "419", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "5.53 ppb", legal: "60 ppb", times: "55", guideline: "0.1 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.951 ppm", legal: "10 ppm", times: "6.8", guideline: "0.14 ppm" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "2.24 ppt", legal: "4 ppt (proposed)", times: "7.5", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "0.520 ppt", legal: "4 ppt (proposed)", times: "5.8", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.28 pCi/L", legal: "5 pCi/L", times: "5.6", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "14.8 ppb", legal: "80 ppb", times: "99", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "4.95 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chromium (total)", level: "3.13 ppb", legal: "100 ppb", guideline: null },
        { name: "Manganese", level: "1.10 ppb", legal: null, guideline: "100 ppb" },
        { name: "Mercury (inorganic)", level: "0.125 ppb", legal: "2 ppb", guideline: "1.2 ppb" },
        { name: "PFBS (forever chemical)", level: "2.75 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "0.360 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Uranium", level: "0.36 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" }
      ]
    },
    /* Added 2026-12-28 from EWG's 2026 data set (testing 2023–2025), by docs/ewg-data/add_utilities.py */
    auburndale: {
      name: "City of Auburndale", pws: "FL6530090", pop: "35,239", set: 2026,
      exceed: [
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "16.1 ppb", legal: "60 ppb", times: "161", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "24.0 ppb", legal: null, times: "399", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.94 pCi/L", legal: "5 pCi/L", times: "19", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "30.1 ppb", legal: "80 ppb", times: "201", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "28.7 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "11.7 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "393.6 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chromium (hexavalent)", level: "0.0109 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Fluoride", level: "0.212 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "1.08 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.00458 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Strontium", level: "0.0840 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.152 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    bartow: {
      name: "City of Bartow", pws: "FL6530315", pop: "21,501", set: 2026,
      exceed: [
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.266 ppb", legal: null, times: "13", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "23.4 ppb", legal: "60 ppb", times: "234", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "36.3 ppb", legal: null, times: "605", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.37 pCi/L", legal: "5 pCi/L", times: "7.3", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "58.9 ppb", legal: "80 ppb", times: "393", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "7.20 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Fluoride", level: "0.580 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.825 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.0142 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Nitrite", level: "0.00450 ppm", legal: "1 ppm", guideline: null },
        { name: "PFBA (forever chemical)", level: "1.45 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.271 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "3.15 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    hainescity: {
      name: "Haines City", pws: "FL6532232", pop: "30,545", set: 2026,
      exceed: [
        { name: "Chlorate", effect: "Harm to the thyroid", level: "638.4 ppb", legal: null, times: "3", guideline: "210 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0514 ppb", legal: null, times: "2.6", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "25.3 ppb", legal: "60 ppb", times: "253", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "37.1 ppb", legal: null, times: "619", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.64 pCi/L", legal: "5 pCi/L", times: "13", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "52.9 ppb", legal: "80 ppb", times: "353", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "16.5 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Fluoride", level: "0.280 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "6.87 ppb", legal: null, guideline: "100 ppb" },
        { name: "Strontium", level: "0.104 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.506 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    lakewales: {
      name: "City of Lake Wales", pws: "FL6532234", pop: "18,722", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.125 ppb", legal: "10 ppb", times: "31", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "23.2 ppb", legal: "60 ppb", times: "232", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "19.8 ppb", legal: null, times: "330", guideline: "0.06 ppb" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "1.15 ppt", legal: "10 ppt", times: "1,150", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "6.15 ppt", legal: "4 ppt (proposed)", times: "21", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "2.02 ppt", legal: "4 ppt (proposed)", times: "22", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.04 pCi/L", legal: "5 pCi/L", times: "21", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "47.9 ppb", legal: "80 ppb", times: "319", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "1,4-Dioxane", level: "0.0850 ppb", legal: null, guideline: "0.35 ppb" },
        { name: "Barium", level: "22.8 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "300.0 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chromium (hexavalent)", level: "0.00500 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Fluoride", level: "0.110 ppm", legal: "4 ppm", guideline: null },
        { name: "Hexachlorocyclopentadiene", level: "0.0151 ppb", legal: "50 ppb", guideline: "2 ppb" },
        { name: "Manganese", level: "4.17 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.274 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "PFBS (forever chemical)", level: "1.72 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "0.983 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.355 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Toluene", level: "0.0620 ppb", legal: "1,000 ppb", guideline: "150 ppb" },
        { name: "Uranium", level: "0.62 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "0.483 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    dundee: {
      name: "Town of Dundee", pws: "FL6530485", pop: "3,824", set: 2026, violation: true,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.800 ppb", legal: "10 ppb", times: "200", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "34.0 ppb", legal: "60 ppb", times: "340", guideline: "0.1 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.611 ppm", legal: "10 ppm", times: "4.4", guideline: "0.14 ppm" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.77 pCi/L", legal: "5 pCi/L", times: "15", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "67.9 ppb", legal: "80 ppb", times: "452", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "1,2-Dibromo-3-chloropropane (DBCP)", level: "0.00181 ppb", legal: null, guideline: "0.0017 ppb" },
        { name: "Aluminum", level: "17.3 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "23.5 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Benzo[a]pyrene", level: "0.00211 ppb", legal: "0.2 ppb", guideline: "0.007 ppb" },
        { name: "Chromium (total)", level: "2.50 ppb", legal: "100 ppb", guideline: null },
        { name: "Dalapon", level: "0.177 ppb", legal: "200 ppb", guideline: null },
        { name: "Di(2-ethylhexyl) phthalate", level: "0.145 ppb", legal: "6 ppb", guideline: "3 ppb" },
        { name: "Ethylene dibromide", level: "0.00717 ppb", legal: "0.05 ppb", guideline: "0.01 ppb" },
        { name: "Fluoride", level: "0.238 ppm", legal: "4 ppm", guideline: null },
        { name: "Hexachlorocyclopentadiene", level: "0.00633 ppb", legal: "50 ppb", guideline: "2 ppb" },
        { name: "Manganese", level: "1.75 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrite", level: "0.001000 ppm", legal: "1 ppm", guideline: null }
      ]
    },
    polksw: {
      name: "Polk County Utilities (Southwest)", pws: "FL6530852", pop: "39,209", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.650 ppb", legal: "10 ppb", times: "163", guideline: "0.004 ppb" },
        { name: "Chlorate", effect: "Harm to the thyroid", level: "863.7 ppb", legal: null, times: "4.1", guideline: "210 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0609 ppb", legal: null, times: "3", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "12.5 ppb", legal: "60 ppb", times: "125", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "25.7 ppb", legal: null, times: "428", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "1.52 ppm", legal: "10 ppm", times: "11", guideline: "0.14 ppm" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.45 pCi/L", legal: "5 pCi/L", times: "9", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "40.7 ppb", legal: "80 ppb", times: "272", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "7.85 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Manganese", level: "0.426 ppb", legal: null, guideline: "100 ppb" },
        { name: "PFBS (forever chemical)", level: "2.10 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "1.07 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.383 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "3.02 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    polkne: {
      name: "Polk County Utilities (Northeast)", pws: "FL6530617", pop: "60,557", set: 2026,
      exceed: [
        { name: "1,2,3-Trichloropropane", effect: "Cancer", level: "0.00308 ppb", legal: null, times: "4.4", guideline: "0.0007 ppb" },
        { name: "Arsenic", effect: "Cancer", level: "0.0833 ppb", legal: "10 ppb", times: "21", guideline: "0.004 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0507 ppb", legal: null, times: "2.5", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "26.2 ppb", legal: "60 ppb", times: "262", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "36.8 ppb", legal: null, times: "614", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "1.01 ppm", legal: "10 ppm", times: "7.2", guideline: "0.14 ppm" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "0.850 ppt", legal: "10 ppt", times: "850", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "5.51 ppt", legal: "4 ppt (proposed)", times: "18", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "2.64 ppt", legal: "4 ppt (proposed)", times: "29", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.30 pCi/L", legal: "5 pCi/L", times: "26", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "50.0 ppb", legal: "80 ppb", times: "333", guideline: "0.15 ppb" },
        { name: "Uranium", effect: "Cancer", level: "1.00 pCi/L", legal: "20 pCi/L", times: "2.3", guideline: "0.43 pCi/L" }
      ],
      other: [
        { name: "Aluminum", level: "9.83 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "21.7 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "320.6 ppb", legal: null, guideline: "210 ppb" },
        { name: "Manganese", level: "3.76 ppb", legal: null, guideline: "100 ppb" },
        { name: "PFBS (forever chemical)", level: "1.48 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "0.292 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "0.258 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.0642 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "2.27 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    waverly: {
      name: "Waverly Water System", pws: "FL6535707", pop: "1,479", set: 2026,
      exceed: [
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "33.5 ppb", legal: "60 ppb", times: "335", guideline: "0.1 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.30 pCi/L", legal: "5 pCi/L", times: "26", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "52.2 ppb", legal: "80 ppb", times: "348", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "137.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Dalapon", level: "0.138 ppb", legal: "200 ppb", guideline: null },
        { name: "Manganese", level: "2.63 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.0183 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Uranium", level: "0.11 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Xylenes (total)", level: "0.859 ppb", legal: "10,000 ppb", guideline: "1,800 ppb" }
      ]
    },
    fortmeade: {
      name: "City of Fort Meade", pws: "FL6530320", pop: "5,455", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.500 ppb", legal: "10 ppb", times: "125", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "14.8 ppb", legal: "60 ppb", times: "148", guideline: "0.1 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.81 pCi/L", legal: "5 pCi/L", times: "16", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "28.0 ppb", legal: "80 ppb", times: "187", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "23.5 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Fluoride", level: "0.370 ppm", legal: "4 ppm", guideline: "100 ppb" },
        { name: "Manganese", level: "0.6 ppb", legal: null, guideline: "100 ppb" },
        { name: "Toluene", level: "0.0760 ppb", legal: "1,000 ppb", guideline: "150 ppb" }
      ]
    },
    frostproof: {
      name: "City of Frostproof", pws: "FL6530627", pop: "3,550", set: 2026,
      exceed: [
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "34.0 ppb", legal: "60 ppb", times: "340", guideline: "0.1 ppb" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "1.70 ppt", legal: "10 ppt", times: "1,700", guideline: "0.001 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.83 pCi/L", legal: "5 pCi/L", times: "37", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "56.8 ppb", legal: "80 ppb", times: "379", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "58.9 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Fluoride", level: "0.232 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "2.94 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.0372 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Uranium", level: "0.01 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" }
      ]
    },
    lakealfred: {
      name: "City of Lake Alfred", pws: "FL6530321", pop: "5,584", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.900 ppb", legal: "10 ppb", times: "225", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "19.8 ppb", legal: "60 ppb", times: "198", guideline: "0.1 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.905 ppm", legal: "10 ppm", times: "6.5", guideline: "0.14 ppm" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "4.55 ppt", legal: "10 ppt", times: "4,550", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "6.10 ppt", legal: "4 ppt (proposed)", times: "20", guideline: "0.3 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: null, level: "3.16 pCi/L", legal: null, times: "63", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "41.5 ppb", legal: "80 ppb", times: "277", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "25.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Di(2-ethylhexyl) phthalate", level: "0.166 ppb", legal: "6 ppb", guideline: "3 ppb" },
        { name: "Fluoride", level: "0.799 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "1.17 ppb", legal: null, guideline: "100 ppb" },
        { name: "Selenium", level: "1.10 ppb", legal: "50 ppb", guideline: "30 ppb" },
        { name: "Uranium", level: "0.60 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" }
      ]
    },
    lakehamilton: {
      name: "Town of Lake Hamilton", pws: "FL6530977", pop: "2,430", set: 2026,
      exceed: [
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "56.2 ppb", legal: "60 ppb", times: "562", guideline: "0.1 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.30 pCi/L", legal: "5 pCi/L", times: "6", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: null, level: "109.2 ppb", legal: "80 ppb", times: "728", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "17.2 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Fluoride", level: "0.190 ppm", legal: "4 ppm", guideline: null },
        { name: "Hexachlorocyclopentadiene", level: "0.0890 ppb", legal: "50 ppb", guideline: "2 ppb" },
        { name: "Manganese", level: "3.70 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.0340 ppm", legal: "10 ppm", guideline: "0.14 ppm" }
      ]
    },
    polkcity: {
      name: "Polk City", pws: "FL6531424", pop: "2,568", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "4.75 ppb", legal: "10 ppb", times: "1,188", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "5.63 ppb", legal: "60 ppb", times: "56", guideline: "0.1 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.367 ppm", legal: "10 ppm", times: "2.6", guideline: "0.14 ppm" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.80 pCi/L", legal: "5 pCi/L", times: "16", guideline: "0.05 pCi/L" },
        { name: "Thallium", effect: "Harm to internal organs", level: "0.600 ppb", legal: "2 ppb", times: "6", guideline: "0.1 ppb" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "6.75 ppb", legal: "80 ppb", times: "45", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "43.5 ppb", legal: null, guideline: "600 ppb" },
        { name: "Antimony", level: "0.300 ppb", legal: "6 ppb", guideline: "1 ppb" },
        { name: "Barium", level: "7.00 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Fluoride", level: "0.290 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "19.5 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrite", level: "0.00513 ppm", legal: "1 ppm", guideline: null },
        { name: "Selenium", level: "2.20 ppb", legal: "50 ppb", guideline: "30 ppb" },
        { name: "Silver", level: "1.000 ppb", legal: null, guideline: null }
      ]
    },
    eaglelake: {
      name: "City of Eagle Lake", pws: "FL6530492", pop: "2,600", set: 2026,
      exceed: [
        { name: "Cadmium", effect: "Harm to the kidney", level: "1.000 ppb", legal: "5 ppb", times: "25", guideline: "0.04 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "14.0 ppb", legal: "60 ppb", times: "140", guideline: "0.1 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.79 pCi/L", legal: "5 pCi/L", times: "16", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "28.4 ppb", legal: "80 ppb", times: "189", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "34.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "18.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Fluoride", level: "0.336 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.500 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.0930 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Selenium", level: "0.1000 ppb", legal: "50 ppb", guideline: "30 ppb" }
      ]
    },
    babsonpark: {
      name: "Babson Park", pws: "FL6530098", pop: "2,161", set: 2026,
      exceed: [
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "27.8 ppb", legal: "60 ppb", times: "278", guideline: "0.1 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.45 pCi/L", legal: "5 pCi/L", times: "29", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "57.7 ppb", legal: "80 ppb", times: "385", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "17.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Manganese", level: "2.60 ppb", legal: null, guideline: "100 ppb" },
        { name: "Xylenes (total)", level: "0.145 ppb", legal: "10,000 ppb", guideline: "1,800 ppb" }
      ]
    },
    northport: {
      name: "North Port Utilities", pws: "FL6580651", pop: "61,163", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.150 ppb", legal: "10 ppb", times: "38", guideline: "0.004 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "6.10 ppb", legal: null, times: "102", guideline: "0.06 ppb" },
        { name: "Chlorate", effect: "Harm to the thyroid", level: "560.8 ppb", legal: null, times: "2.7", guideline: "210 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "9.40 ppb", legal: null, times: "24", guideline: "0.4 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "1.71 ppb", legal: null, times: "57", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "2.92 ppb", legal: null, times: "29", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "7.58 ppb", legal: null, times: "38", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "13.1 ppb", legal: "60 ppb", times: "131", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "38.4 ppb", legal: null, times: "640", guideline: "0.06 ppb" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "1.20 ppt", legal: "4 ppt (proposed)", times: "13", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.00 pCi/L", legal: "5 pCi/L", times: "20", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "19.3 ppb", legal: "80 ppb", times: "128", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "2.57 ppb", legal: null, times: "26", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "3.68 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "5.72 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Bromoform", level: "0.904 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Chromium (hexavalent)", level: "0.00825 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Cyanide", level: "13.2 ppb", legal: "200 ppb", guideline: null },
        { name: "Hexachlorocyclopentadiene", level: "0.0106 ppb", legal: "50 ppb", guideline: "2 ppb" },
        { name: "Manganese", level: "11.9 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "0.248 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "1.10 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.0529 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "PFBS (forever chemical)", level: "2.20 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "2.55 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "1.07 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFOS (a “forever chemical”)", level: "0.315 ppt", legal: "4 ppt (proposed)", guideline: "0.3 ppt" },
        { name: "PFPeA (forever chemical)", level: "1.89 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Selenium", level: "0.360 ppb", legal: "50 ppb", guideline: "30 ppb" },
        { name: "Strontium", level: "1.24 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.476 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    englewood: {
      name: "Englewood Water District", pws: "FL6580531", pop: "38,265", set: 2026,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "3.16 ppb", legal: null, times: "53", guideline: "0.06 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "9.38 ppb", legal: null, times: "23", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0778 ppb", legal: null, times: "3.9", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "2.05 ppb", legal: null, times: "68", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "1.60 ppb", legal: null, times: "16", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "12.9 ppb", legal: null, times: "65", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "19.7 ppb", legal: "60 ppb", times: "197", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "19.8 ppb", legal: null, times: "330", guideline: "0.06 ppb" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "14.5 ppb", legal: "80 ppb", times: "96", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "1.85 ppb", legal: null, times: "19", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "11.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Bromoform", level: "0.420 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Fluoride", level: "0.0180 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "1.000 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "0.845 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "2.12 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.0583 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Nitrite", level: "0.00450 ppm", legal: "1 ppm", guideline: null },
        { name: "Strontium", level: "0.150 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.378 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    longboat: {
      name: "Town of Longboat Key", pws: "FL6411098", pop: "7,098", set: 2026, violation: true,
      exceed: [
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0615 ppb", legal: null, times: "3.1", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "41.7 ppb", legal: "60 ppb", times: "417", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "61.7 ppb", legal: null, times: "1,029", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.51 pCi/L", legal: "5 pCi/L", times: "10", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "32.1 ppb", legal: "80 ppb", times: "214", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "64.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Atrazine", level: "0.0210 ppb", legal: "3 ppb", guideline: "0.1 ppb" },
        { name: "Barium", level: "14.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "276.3 ppb", legal: null, guideline: "210 ppb" },
        { name: "Fluoride", level: "0.230 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "6.59 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.260 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "PFBA (forever chemical)", level: "0.458 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "1.91 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "1.78 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    charlotte: {
      name: "Charlotte County Utilities", pws: "FL5084100", pop: "173,078", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.607 ppb", legal: "10 ppb", times: "152", guideline: "0.004 ppb" },
        { name: "Cadmium", effect: "Harm to the kidney", level: "0.333 ppb", legal: "5 ppb", times: "8.3", guideline: "0.04 ppb" },
        { name: "Chlorate", effect: "Harm to the thyroid", level: "660.9 ppb", legal: null, times: "3.1", guideline: "210 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "27.8 ppb", legal: "60 ppb", times: "278", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "24.9 ppb", legal: null, times: "415", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.294 ppm", legal: "10 ppm", times: "2.1", guideline: "0.14 ppm" },
        { name: "Nitrate and nitrite", effect: "Cancer", level: "0.329 ppm", legal: "10 ppm", times: "2.4", guideline: "0.14 ppm" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "1.43 ppt", legal: "4 ppt (proposed)", times: "4.8", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "1.73 ppt", legal: "4 ppt (proposed)", times: "19", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.65 pCi/L", legal: "5 pCi/L", times: "13", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "49.2 ppb", legal: "80 ppb", times: "328", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "61.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Antimony", level: "0.0333 ppb", legal: "6 ppb", guideline: "1 ppb" },
        { name: "Barium", level: "9.33 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chromium (hexavalent)", level: "0.0314 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Chromium (total)", level: "1.000 ppb", legal: "100 ppb", guideline: null },
        { name: "Fluoride", level: "0.239 ppm", legal: "4 ppm", guideline: null },
        { name: "Hexachlorocyclopentadiene", level: "0.0405 ppb", legal: "50 ppb", guideline: "2 ppb" },
        { name: "Manganese", level: "2.55 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrite", level: "0.00267 ppm", legal: "1 ppm", guideline: null },
        { name: "PFBS (forever chemical)", level: "5.47 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "7.47 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "1.30 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "4.60 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Selenium", level: "0.667 ppb", legal: "50 ppb", guideline: "30 ppb" },
        { name: "Strontium", level: "1.18 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "1.06 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    puntagorda: {
      name: "City of Punta Gorda", pws: "FL6080051", pop: "36,302", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "1.40 ppb", legal: "10 ppb", times: "350", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "27.0 ppb", legal: "60 ppb", times: "270", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "33.8 ppb", legal: null, times: "564", guideline: "0.06 ppb" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "1.03 ppt", legal: "4 ppt (proposed)", times: "11", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.57 pCi/L", legal: "5 pCi/L", times: "11", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "49.9 ppb", legal: "80 ppb", times: "333", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "106.5 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "19.7 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chromium (hexavalent)", level: "0.0215 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Cyanide", level: "17.3 ppb", legal: "200 ppb", guideline: null },
        { name: "Fluoride", level: "0.0940 ppm", legal: "4 ppm", guideline: null },
        { name: "Germanium", level: "0.113 ppb", legal: null, guideline: null },
        { name: "Manganese", level: "17.1 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.270 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Nitrite", level: "0.0374 ppm", legal: "1 ppm", guideline: null },
        { name: "PFBS (forever chemical)", level: "3.30 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "3.15 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "1.70 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Simazine", level: "0.0250 ppb", legal: "4 ppb", guideline: "0.1 ppb" },
        { name: "Strontium", level: "2.91 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.891 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    desoto: {
      name: "DeSoto County Water System", pws: "FL6144898", pop: "4,563", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.607 ppb", legal: "10 ppb", times: "152", guideline: "0.004 ppb" },
        { name: "Cadmium", effect: "Harm to the kidney", level: "0.333 ppb", legal: "5 ppb", times: "8.3", guideline: "0.04 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "38.5 ppb", legal: "60 ppb", times: "385", guideline: "0.1 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.294 ppm", legal: "10 ppm", times: "2.1", guideline: "0.14 ppm" },
        { name: "Nitrate and nitrite", effect: "Cancer", level: "0.329 ppm", legal: "10 ppm", times: "2.4", guideline: "0.14 ppm" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "2.35 ppt", legal: "4 ppt (proposed)", times: "26", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.65 pCi/L", legal: "5 pCi/L", times: "13", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "58.7 ppb", legal: "80 ppb", times: "392", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "61.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Antimony", level: "0.0333 ppb", legal: "6 ppb", guideline: "1 ppb" },
        { name: "Barium", level: "9.33 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chromium (total)", level: "1.000 ppb", legal: "100 ppb", guideline: null },
        { name: "Fluoride", level: "0.239 ppm", legal: "4 ppm", guideline: null },
        { name: "Hexachlorocyclopentadiene", level: "0.0405 ppb", legal: "50 ppb", guideline: "2 ppb" },
        { name: "Manganese", level: "1.000 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrite", level: "0.00267 ppm", legal: "1 ppm", guideline: null },
        { name: "PFBS (forever chemical)", level: "5.80 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "8.25 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHpA (forever chemical)", level: "0.800 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "4.05 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "5.48 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Selenium", level: "0.667 ppb", legal: "50 ppb", guideline: "30 ppb" }
      ]
    },
    wauchula: {
      name: "City of Wauchula", pws: "FL6250329", pop: "5,000", set: 2026,
      exceed: [
        { name: "Antimony", effect: "Harm to the stomach and intestines", level: "3.00 ppb", legal: "6 ppb", times: "3", guideline: "1 ppb" },
        { name: "Arsenic", effect: "Cancer", level: "1.000 ppb", legal: "10 ppb", times: "250", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "5.80 ppb", legal: "60 ppb", times: "58", guideline: "0.1 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "3.10 pCi/L", legal: "5 pCi/L", times: "62", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "30.1 ppb", legal: "80 ppb", times: "200", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "62.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "37.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Beryllium", level: "1.000 ppb", legal: "4 ppb", guideline: "1 ppb" },
        { name: "Fluoride", level: "0.0470 ppm", legal: "4 ppm", guideline: null },
        { name: "Nitrate", level: "0.0110 ppm", legal: "10 ppm", guideline: "0.14 ppm" }
      ]
    },
    bowlinggreen: {
      name: "City of Bowling Green", pws: "FL6252022", pop: "2,940", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "2.00 ppb", legal: "10 ppb", times: "500", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "14.2 ppb", legal: "60 ppb", times: "142", guideline: "0.1 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.90 pCi/L", legal: "5 pCi/L", times: "18", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "45.8 ppb", legal: "80 ppb", times: "305", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "47.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "52.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chromium (total)", level: "2.00 ppb", legal: "100 ppb", guideline: null },
        { name: "Fluoride", level: "0.160 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.850 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.0103 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Selenium", level: "2.00 ppb", legal: "50 ppb", guideline: "30 ppb" }
      ]
    },
    zolfosprings: {
      name: "City of Zolfo Springs", pws: "FL6250332", pop: "2,062", set: 2026,
      exceed: [
        { name: "Cadmium", effect: "Harm to the kidney", level: "1.000 ppb", legal: "5 ppb", times: "25", guideline: "0.04 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "13.6 ppb", legal: "60 ppb", times: "136", guideline: "0.1 ppb" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "53.7 ppb", legal: "80 ppb", times: "358", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "59.0 ppb", legal: null, guideline: "600 ppb" },
        { name: "Antimony", level: "0.1000 ppb", legal: "6 ppb", guideline: "1 ppb" },
        { name: "Barium", level: "43.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Fluoride", level: "1.01 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "1.000 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.102 ppm", legal: "10 ppm", guideline: "0.14 ppm" }
      ]
    },
    usf: {
      name: "University of South Florida", pws: "FL6291882", pop: "47,586", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.300 ppb", legal: "10 ppb", times: "75", guideline: "0.004 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "8.31 ppb", legal: null, times: "139", guideline: "0.06 ppb" },
        { name: "Bromoform", effect: "Cancer", level: "1.47 ppb", legal: null, times: "2.9", guideline: "0.5 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "8.33 ppb", legal: null, times: "21", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.163 ppb", legal: null, times: "8.1", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "2.01 ppb", legal: null, times: "67", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "6.57 ppb", legal: null, times: "66", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "6.09 ppb", legal: null, times: "30", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "12.0 ppb", legal: "60 ppb", times: "120", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "19.8 ppb", legal: null, times: "330", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.765 ppm", legal: "10 ppm", times: "5.5", guideline: "0.14 ppm" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "11.0 ppt", legal: "10 ppt", times: "11,000", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "24.0 ppt", legal: "4 ppt (proposed)", times: "80", guideline: "0.3 ppt" },
        { name: "PFOA (a “forever chemical”)", effect: "Cancer", level: "10.3 ppt", legal: "4 ppt (proposed)", times: "114", guideline: "0.09 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "4.00 pCi/L", legal: "5 pCi/L", times: "80", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "24.9 ppb", legal: "80 ppb", times: "166", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "2.41 ppb", legal: null, times: "24", guideline: "0.1 ppb" },
        { name: "Uranium", effect: "Cancer", level: "1.14 pCi/L", legal: "20 pCi/L", times: "2.6", guideline: "0.43 pCi/L" }
      ],
      other: [
        { name: "1,4-Dioxane", level: "0.160 ppb", legal: null, guideline: "0.35 ppb" },
        { name: "Barium", level: "29.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "109.9 ppb", legal: null, guideline: "210 ppb" },
        { name: "Fluoride", level: "0.0800 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "8.35 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "1.16 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "0.359 ppb", legal: null, guideline: "53 ppb" },
        { name: "PFBS (forever chemical)", level: "13.0 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "7.45 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHpA (forever chemical)", level: "3.90 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "7.05 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "9.40 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.635 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "2.83 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    macdill: {
      name: "MacDill Air Force Base", pws: "FL6296193", pop: "11,965", set: 2026,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "8.38 ppb", legal: null, times: "140", guideline: "0.06 ppb" },
        { name: "Bromoform", effect: "Cancer", level: "1.78 ppb", legal: null, times: "3.6", guideline: "0.5 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "10.0 ppb", legal: null, times: "25", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0596 ppb", legal: null, times: "3", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "2.43 ppb", legal: null, times: "81", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "5.79 ppb", legal: null, times: "58", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "8.73 ppb", legal: null, times: "44", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "13.6 ppb", legal: "60 ppb", times: "136", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "27.8 ppb", legal: null, times: "463", guideline: "0.06 ppb" },
        { name: "PFHxS (a “forever chemical”)", effect: null, level: "2.63 ppt", legal: "10 ppt", times: "2,625", guideline: "0.001 ppt" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "5.43 ppt", legal: "4 ppt (proposed)", times: "18", guideline: "0.3 ppt" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "26.0 ppb", legal: "80 ppb", times: "173", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "1.02 ppb", legal: null, times: "10", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Chlorate", level: "69.7 ppb", legal: null, guideline: "210 ppb" },
        { name: "Manganese", level: "1.53 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "1.14 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "0.291 ppb", legal: null, guideline: "53 ppb" },
        { name: "PFBS (forever chemical)", level: "5.05 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "4.60 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "4.28 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "5.65 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.184 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.0613 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    stleo: {
      name: "St. Leo University", pws: "FL6515161", pop: "2,501", set: 2026, violation: true,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "1.40 ppb", legal: "10 ppb", times: "350", guideline: "0.004 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "2.18 ppb", legal: "60 ppb", times: "22", guideline: "0.1 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "1.71 ppm", legal: "10 ppm", times: "12", guideline: "0.14 ppm" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.63 pCi/L", legal: "5 pCi/L", times: "13", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "9.39 ppb", legal: "80 ppb", times: "63", guideline: "0.15 ppb" },
        { name: "Uranium", effect: "Cancer", level: "1.40 pCi/L", legal: null, times: "3.3", guideline: "0.43 pCi/L" }
      ],
      other: [
        { name: "Barium", level: "6.00 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Manganese", level: "2.24 ppb", legal: null, guideline: "100 ppb" }
      ]
    },
    /* Added 2026-12-29 from EWG's 2026 data set, by apply_refresh.py */
    orangesouth: {
      name: "Orange County Utilities (South)", pws: "FL3484119", pop: "80,738", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.143 ppb", legal: "10 ppb", times: "36", guideline: "0.004 ppb" },
        { name: "Bromate", effect: "Cancer", level: "5.85 ppb", legal: "10 ppb", times: "59", guideline: "0.1 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "14.2 ppb", legal: null, times: "236", guideline: "0.06 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "28.8 ppb", legal: null, times: "72", guideline: "0.4 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "0.955 ppb", legal: null, times: "32", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "6.26 ppb", legal: null, times: "63", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "13.1 ppb", legal: null, times: "66", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "27.9 ppb", legal: "60 ppb", times: "279", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "46.2 ppb", legal: null, times: "770", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.75 pCi/L", legal: "5 pCi/L", times: "15", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "52.6 ppb", legal: "80 ppb", times: "350", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "11.4 ppb", legal: null, times: "114", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Antimony", level: "0.0350 ppb", legal: "6 ppb", guideline: "1 ppb" },
        { name: "Barium", level: "15.7 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Bromoform", level: "0.178 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Chlorate", level: "300.3 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chromium (hexavalent)", level: "0.00966 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Cyanide", level: "0.343 ppb", legal: "200 ppb", guideline: null },
        { name: "Fluoride", level: "0.574 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "1.25 ppb", legal: null, guideline: "100 ppb" },
        { name: "Mercury (inorganic)", level: "0.00250 ppb", legal: "2 ppb", guideline: "1.2 ppb" },
        { name: "Monobromoacetic acid", level: "0.103 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "2.25 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.0154 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Strontium", level: "0.898 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.114 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    bradenton: {
      name: "City of Bradenton", pws: "FL6410182", pop: "58,584", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "1.000 ppb", legal: "10 ppb", times: "250", guideline: "0.004 ppb" },
        { name: "Chlorate", effect: "Harm to the thyroid", level: "423.1 ppb", legal: null, times: "2", guideline: "210 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "24.5 ppb", legal: "60 ppb", times: "245", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "20.2 ppb", legal: null, times: "337", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.28 pCi/L", legal: "5 pCi/L", times: "26", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "16.0 ppb", legal: "80 ppb", times: "107", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "107.5 ppb", legal: null, guideline: "600 ppb" },
        { name: "Atrazine", level: "0.00675 ppb", legal: "3 ppb", guideline: "0.1 ppb" },
        { name: "Barium", level: "44.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chromium (total)", level: "1.50 ppb", legal: "100 ppb", guideline: null },
        { name: "Cobalt", level: "1.29 ppb", legal: null, guideline: "70 ppb" },
        { name: "Fluoride", level: "0.772 ppm", legal: "4 ppm", guideline: null },
        { name: "Hexachlorocyclopentadiene", level: "0.0190 ppb", legal: "50 ppb", guideline: "2 ppb" },
        { name: "Lithium", level: "3.10 ppb", legal: null, guideline: null },
        { name: "Manganese", level: "1.74 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrate", level: "0.144 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "PFBS (forever chemical)", level: "3.50 ppt", legal: null, guideline: "2,000 ppt" },
        { name: "PFBA (forever chemical)", level: "5.63 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFHxA (forever chemical)", level: "4.08 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "PFPeA (forever chemical)", level: "5.45 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Selenium", level: "1.50 ppb", legal: "50 ppb", guideline: "30 ppb" },
        { name: "Silver", level: "0.500 ppb", legal: null, guideline: null },
        { name: "Strontium", level: "2.31 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.0275 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    sarasota: {
      name: "City of Sarasota", pws: "FL6580326", pop: "55,364", set: 2026,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "14.0 ppb", legal: null, times: "233", guideline: "0.06 ppb" },
        { name: "Bromoform", effect: "Cancer", level: "11.9 ppb", legal: null, times: "24", guideline: "0.5 ppb" },
        { name: "Chlorate", effect: "Harm to the thyroid", level: "620.0 ppb", legal: null, times: "3", guideline: "210 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "6.83 ppb", legal: null, times: "17", guideline: "0.4 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "3.93 ppb", legal: null, times: "131", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "21.5 ppb", legal: null, times: "215", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "2.04 ppb", legal: null, times: "10", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "8.31 ppb", legal: "60 ppb", times: "83", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "13.3 ppb", legal: null, times: "222", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.40 pCi/L", legal: "5 pCi/L", times: "8", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "53.3 ppb", legal: "80 ppb", times: "355", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "1.38 ppb", legal: null, times: "14", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Barium", level: "6.90 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chromium (hexavalent)", level: "0.0125 ppb", legal: null, guideline: "0.02 ppb" },
        { name: "Fluoride", level: "0.220 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.750 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "0.894 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "0.0528 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.0975 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Nitrite", level: "0.0650 ppm", legal: "1 ppm", guideline: null },
        { name: "Strontium", level: "1.65 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.125 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    venice: {
      name: "City of Venice", pws: "FL6581901", pop: "31,358", set: 2026,
      exceed: [
        { name: "Bromodichloromethane", effect: "Cancer", level: "2.24 ppb", legal: null, times: "37", guideline: "0.06 ppb" },
        { name: "Bromoform", effect: "Cancer", level: "3.31 ppb", legal: null, times: "6.6", guideline: "0.5 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "1.48 ppb", legal: null, times: "49", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "4.60 ppb", legal: null, times: "46", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "1.40 ppb", legal: "60 ppb", times: "14", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "5.65 ppb", legal: null, times: "94", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.64 pCi/L", legal: "5 pCi/L", times: "33", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "10.9 ppb", legal: "80 ppb", times: "72", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Chlorate", level: "391.8 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chloroform", level: "0.678 ppb", legal: null, guideline: "0.4 ppb" },
        { name: "Dichloroacetic acid", level: "0.138 ppb", legal: null, guideline: "0.2 ppb" },
        { name: "Fluoride", level: "0.130 ppm", legal: "4 ppm", guideline: null },
        { name: "Strontium", level: "0.867 ppb", legal: null, guideline: "1,500 ppb" }
      ]
    },
    brooksville: {
      name: "City of Brooksville", pws: "FL6272180", pop: "11,500", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.600 ppb", legal: "10 ppb", times: "150", guideline: "0.004 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "4.29 ppb", legal: null, times: "72", guideline: "0.06 ppb" },
        { name: "Bromoform", effect: "Cancer", level: "1.30 ppb", legal: null, times: "2.6", guideline: "0.5 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "2.90 ppb", legal: null, times: "7.2", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.476 ppb", legal: null, times: "24", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "1.52 ppb", legal: null, times: "51", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "4.06 ppb", legal: null, times: "41", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "1.13 ppb", legal: null, times: "5.7", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "2.65 ppb", legal: "60 ppb", times: "27", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "4.35 ppb", legal: null, times: "73", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.510 ppm", legal: "10 ppm", times: "3.6", guideline: "0.14 ppm" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "0.83 pCi/L", legal: "5 pCi/L", times: "17", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "12.5 ppb", legal: "80 ppb", times: "84", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "5.30 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Fluoride", level: "0.535 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.658 ppb", legal: null, guideline: "100 ppb" },
        { name: "Nitrite", level: "0.0104 ppm", legal: "1 ppm", guideline: null },
        { name: "Strontium", level: "0.618 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "3.81 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    sugarmill: {
      name: "Sugarmill Woods Water System", pws: "FL6091735", pop: "13,935", set: 2026,
      exceed: [
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.705 ppb", legal: null, times: "35", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "0.385 ppb", legal: null, times: "6.4", guideline: "0.06 ppb" },
        { name: "Nitrate", effect: "Cancer", level: "0.680 ppm", legal: "10 ppm", times: "4.9", guideline: "0.14 ppm" }
      ],
      other: [
        { name: "Barium", level: "3.55 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "174.8 ppb", legal: null, guideline: "210 ppb" },
        { name: "Fluoride", level: "0.104 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "0.0625 ppb", legal: null, guideline: "100 ppb" },
        { name: "Strontium", level: "0.124 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Total trihalomethanes (TTHMs)", level: "0.198 ppb", legal: "80 ppb", guideline: "0.15 ppb" },
        { name: "Uranium", level: "0.46 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "1.80 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    sevensprings: {
      name: "FGUA Seven Springs (New Port Richey)", pws: "FL6512214", pop: "32,834", set: 2026, violation: true,
      exceed: [
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0700 ppb", legal: null, times: "3.5", guideline: "0.02 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "27.9 ppb", legal: "60 ppb", times: "279", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "32.3 ppb", legal: null, times: "539", guideline: "0.06 ppb" },
        { name: "PFOS (a “forever chemical”)", effect: null, level: "2.25 ppt", legal: "4 ppt (proposed)", times: "7.5", guideline: "0.3 ppt" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.30 pCi/L", legal: "5 pCi/L", times: "26", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "34.2 ppb", legal: "80 ppb", times: "228", guideline: "0.15 ppb" }
      ],
      other: [
        { name: "Barium", level: "18.0 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Chlorate", level: "337.0 ppb", legal: null, guideline: "210 ppb" },
        { name: "Manganese", level: "1.56 ppb", legal: null, guideline: "100 ppb" },
        { name: "Strontium", level: "0.288 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Vanadium", level: "0.478 ppb", legal: null, guideline: "21 ppb" }
      ]
    },
    safetyharbor: {
      name: "City of Safety Harbor", pws: "FL6521576", pop: "16,473", set: 2026,
      exceed: [
        { name: "Arsenic", effect: "Cancer", level: "0.267 ppb", legal: "10 ppb", times: "67", guideline: "0.004 ppb" },
        { name: "Bromodichloromethane", effect: "Cancer", level: "6.91 ppb", legal: null, times: "115", guideline: "0.06 ppb" },
        { name: "Cadmium", effect: "Harm to the kidney", level: "1.67 ppb", legal: "5 ppb", times: "42", guideline: "0.04 ppb" },
        { name: "Chloroform", effect: "Cancer", level: "32.1 ppb", legal: null, times: "80", guideline: "0.4 ppb" },
        { name: "Chromium (hexavalent)", effect: "Cancer", level: "0.0895 ppb", legal: null, times: "4.5", guideline: "0.02 ppb" },
        { name: "Dibromoacetic acid", effect: null, level: "1.42 ppb", legal: null, times: "47", guideline: "0.03 ppb" },
        { name: "Dibromochloromethane", effect: "Cancer", level: "3.37 ppb", legal: null, times: "34", guideline: "0.1 ppb" },
        { name: "Dichloroacetic acid", effect: "Cancer", level: "11.1 ppb", legal: null, times: "55", guideline: "0.2 ppb" },
        { name: "Haloacetic acids (HAA5)", effect: "Cancer", level: "27.0 ppb", legal: "60 ppb", times: "270", guideline: "0.1 ppb" },
        { name: "Haloacetic acids (HAA9)", effect: "Cancer", level: "25.5 ppb", legal: null, times: "425", guideline: "0.06 ppb" },
        { name: "Radium, combined (-226 and -228)", effect: "Cancer", level: "1.70 pCi/L", legal: "5 pCi/L", times: "34", guideline: "0.05 pCi/L" },
        { name: "Total trihalomethanes (TTHMs)", effect: "Cancer", level: "46.7 ppb", legal: "80 ppb", times: "312", guideline: "0.15 ppb" },
        { name: "Trichloroacetic acid", effect: "Cancer", level: "7.99 ppb", legal: null, times: "80", guideline: "0.1 ppb" }
      ],
      other: [
        { name: "Aluminum", level: "17.9 ppb", legal: null, guideline: "600 ppb" },
        { name: "Barium", level: "14.7 ppb", legal: "2,000 ppb", guideline: "700 ppb" },
        { name: "Bromoform", level: "0.675 ppb", legal: null, guideline: "0.5 ppb" },
        { name: "Chlorate", level: "83.1 ppb", legal: null, guideline: "210 ppb" },
        { name: "Chromium (total)", level: "3.50 ppb", legal: "100 ppb", guideline: null },
        { name: "Fluoride", level: "0.625 ppm", legal: "4 ppm", guideline: null },
        { name: "Manganese", level: "3.27 ppb", legal: null, guideline: "100 ppb" },
        { name: "Monobromoacetic acid", level: "1.36 ppb", legal: null, guideline: "25 ppb" },
        { name: "Monochloroacetic acid", level: "1.30 ppb", legal: null, guideline: "53 ppb" },
        { name: "Nitrate", level: "0.115 ppm", legal: "10 ppm", guideline: "0.14 ppm" },
        { name: "Nitrite", level: "0.0150 ppm", legal: "1 ppm", guideline: null },
        { name: "PFPeA (forever chemical)", level: "1.26 ppt", legal: null, guideline: "1,000 ppt" },
        { name: "Strontium", level: "0.416 ppb", legal: null, guideline: "1,500 ppb" },
        { name: "Uranium", level: "0.15 pCi/L", legal: "20 pCi/L", guideline: "0.43 pCi/L" },
        { name: "Vanadium", level: "0.318 ppb", legal: null, guideline: "21 ppb" }
      ]
    }
  },
  zipMap: {
    // 2026-11-13 from EWG's ZIP search: Dade City 33525, 33523 (EWG lists Hernando County Utility-east first; it
    // covers Ridge Manor), San Antonio 33576; St. Pete Beach, Indian Rocks Beach, Belleair Beach and Thonotosassa
    // were reached only through the old 3-digit guess, EWG confirms the same utility.
    "33525": "dadecity", "33523": "dadecity", "33576": "pasco", "33706": "pinellas", "33785": "pinellas", "33786": "pinellas", "33592": "hillssc",
    "34689": "tarpon", "34688": "pinellas",
    "34698": "dunedin",
    "34677": "oldsmar",
    "34683": "pinellas", "34684": "pinellas", "34685": "pinellas", "34695": "safetyharbor",
    "33770": "pinellas", "33771": "pinellas", "33772": "pinellas", "33773": "pinellas",
    "33774": "pinellas", "33776": "pinellas", "33777": "pinellas", "33778": "pinellas",
    "33760": "pinellas", "33762": "pinellas", "33764": "clearwater", "33708": "pinellas",
    "33755": "clearwater", "33756": "clearwater", "33759": "clearwater", "33761": "clearwater",
    "33763": "clearwater", "33765": "clearwater", "33767": "clearwater",
    "33780": "pinellaspark", "33781": "pinellaspark", "33782": "pinellaspark",
    "33701": "stpete", "33702": "stpete", "33703": "stpete", "33704": "stpete",
    "33705": "stpete", "33707": "stpete", "33709": "stpete", "33710": "stpete",
    "33711": "stpete", "33712": "stpete", "33713": "stpete", "33714": "stpete",
    "33715": "stpete", "33716": "stpete",
    "33602": "tampa", "33603": "tampa", "33604": "tampa", "33605": "tampa",
    "33606": "tampa", "33607": "tampa", "33609": "tampa", "33610": "tampa",
    "33611": "tampa", "33612": "tampa", "33613": "tampa", "33616": "tampa",
    "33617": "tampa", "33629": "tampa", "33647": "tampa",
    "33614": "tampa", "33615": "hillsnw", "33618": "hillsnw", "33624": "hillsnw",
    "33625": "hillsnw", "33626": "hillsnw", "33634": "tampa", "33635": "hillsnw",
    "33548": "hillsnw", "33549": "pasco", "33556": "pasco", "33558": "hillsnw", "33559": "hillsnw",
    "33510": "hillssc", "33511": "hillssc", "33527": "hillssc", "33534": "hillssc",
    "33547": "hillssc", "33569": "hillssc", "33570": "hillssc", "33572": "hillssc",
    "33573": "hillssc", "33578": "hillssc", "33579": "hillssc", "33584": "hillssc",
    "33594": "hillssc", "33596": "hillssc", "33598": "hillssc", "33619": "tampa",
    "34652": "pasco", "34653": "npr",
    "34654": "pasco", "34655": "sevensprings", "34667": "pasco", "34668": "pasco",
    "34669": "pasco", "34690": "pasco", "34691": "pasco", "34610": "pasco",
    "34637": "pasco", "34638": "pasco", "34639": "pasco",
    "33543": "pasco", "33544": "pasco", "33545": "pasco",
    "33617": "tampa", "33637": "temple",
    "33563": "plantcity", "33565": "plantcity", "33566": "plantcity", "33567": "plantcity",
    "33540": "zephyrhills", "33541": "pasco", "33542": "zephyrhills",
    "34601": "brooksville", "34602": "hernando", "34604": "hernando", "34606": "hernando",
    "34607": "hernando", "34608": "hernando", "34609": "hernando", "34613": "hernando", "34614": "hernando",
    "34201": "manatee", "34202": "manatee", "34203": "manatee", "34205": "bradenton",
    "34207": "manatee", "34208": "bradenton", "34209": "manatee", "34210": "manatee",
    "34211": "manatee", "34212": "manatee", "34219": "manatee", "34221": "manatee",
    "34222": "manatee", "34243": "manatee", "34251": "manatee",
    // 2026-12-28: Anna Maria Island (Anna Maria 34216, Holmes Beach 34217, Bradenton Beach 34218) is supplied by
    // Manatee County Utilities (the county's boil-water notices for the island, and two local water companies' utility
    // pages). EWG's ZIP search wrongly gives these a 290-person "Manatee Utilities" system in Chiefland, so the
    // 11-13 scrape skipped them and the site said "no report yet" (a visitor in Anna Maria hit it).
    "34216": "manatee", "34217": "manatee", "34218": "manatee",
    "34229": "sarasotaco", "34231": "sarasotaco", "34232": "sarasotaco", "34233": "sarasotaco",
    "34234": "sarasota", "34235": "sarasotaco", "34236": "sarasota", "34237": "sarasota",
    "34238": "sarasotaco", "34239": "sarasota", "34240": "sarasotaco", "34241": "sarasotaco",
    "34242": "sarasotaco", "34275": "sarasotaco", "34285": "venice", "34287": "northport",
    "34288": "northport", "34289": "northport", "34292": "sarasotaco", "34293": "sarasotaco",
    "33801": "lakeland", "33803": "lakeland", "33805": "lakeland", "33809": "lakeland",
    "33810": "lakeland", "33811": "lakeland", "33812": "lakeland", "33813": "lakeland", "33815": "lakeland",
    "33880": "winterhaven", "33881": "winterhaven", "33884": "winterhaven",
    "32801": "ouc", "32803": "ouc", "32804": "ouc", "32805": "ouc", "32806": "ouc",
    "32807": "ouc", "32808": "ouc", "32809": "ouc", "32810": "ouc", "32811": "ouc",
    "32812": "ouc", "32814": "ouc", "32822": "ouc", "32824": "orangesouth", "32827": "ouc",
    "32829": "ouc", "32832": "ouc", "32839": "ouc",
    "34741": "toho", "34743": "toho", "34744": "toho", "34746": "toho",
    "34747": "toho", "34758": "toho", "34759": "toho",
    /* 2026-12-28: the ZIPs Christian circled on the coverage map. Each is the utility that serves at least half of the
       ZIP's residents who are on a utility (US EPA service-area boundaries against 2020 census blocks). */
    "33503": "hillssc", "33550": "hillssc", "33574": "stleo", "33620": "usf", "33621": "macdill",
    "33744": "pinellas", "33823": "auburndale", "33827": "babsonpark", "33830": "bartow", "33834": "bowlinggreen",
    "33838": "dundee", "33839": "eaglelake", "33841": "fortmeade", "33843": "frostproof", "33844": "hainescity",
    "33847": "fortmeade", "33848": "toho", "33850": "lakealfred", "33851": "lakehamilton", "33853": "lakewales",
    "33859": "lakewales", "33860": "polksw", "33868": "polkcity", "33873": "wauchula", "33877": "waverly",
    "33890": "zolfosprings", "33897": "polkne", "33898": "lakewales", "33946": "charlotte", "33947": "charlotte",
    "33948": "charlotte", "33950": "puntagorda", "33952": "charlotte", "33953": "charlotte", "33954": "charlotte",
    "33980": "charlotte", "33981": "charlotte", "33983": "charlotte", "34215": "manatee", "34223": "englewood",
    "34224": "charlotte", "34228": "longboat", "34250": "manatee", "34269": "desoto", "34286": "northport",
    "34291": "northport", "34679": "pasco", "34681": "pinellas"
    /* 2026-12-29: ZIPs above re-pointed to the utility serving the most residents (US EPA service areas, 2020 census blocks).
       Held where that map is computer-guessed or overlapping: 32810, 32829, 33559, 33811, 33812, 33813, 34602, 34614. */
  },
  /* ZIPs with more than one utility, or where the service map cannot settle which: script.js and report-pdf/make_report.py
     tell the reader to check the name on their water bill. */
  splitZips: {
    "32810": true, "32824": true, "32829": true, "33549": true, "33559": true, "33565": true,
    "33592": true, "33810": true, "33811": true, "33812": true, "33813": true, "33880": true, "34602": true, "34614": true, "34691": true
  },
  /* No more 3-digit guessing (2026-11-13): "335" sent Dade City, San Antonio and five Sumter County towns to
     Hillsborough's report, "347" sent Lake County to Kissimmee's, "342" sent Charlotte and DeSoto to Sarasota's.
     A ZIP gets a report only when zipMap names its utility. serviceZips is every ZIP in the counties the site
     says Dave serves (Pinellas, Hillsborough, Pasco, Hernando, Manatee, Sarasota, Polk, Orange, Osceola; the Charlotte,
     Hardee, Lake and DeSoto ZIPs Christian circled were added 2026-12-28), from
     the zipcodes package: in it without a utility = "no report on file, call Dave"; not in it = out of area.
     prefixMap stays empty so a browser holding the old script.js does not break. */
  prefixMap: {},
  serviceZips: [
    "32703", "32704", "32709", "32710", "32712", "32733", "32751", "32768", "32777", "32789", "32790", "32792", "32793", "32794",
    "32798", "32801", "32802", "32803", "32804", "32805", "32806", "32807", "32808", "32809", "32810", "32811", "32812", "32814",
    "32816", "32817", "32818", "32819", "32820", "32821", "32822", "32824", "32825", "32826", "32827", "32828", "32829", "32830",
    "32831", "32832", "32833", "32834", "32835", "32836", "32837", "32839", "32853", "32854", "32855", "32856", "32857", "32858",
    "32859", "32860", "32861", "32862", "32867", "32868", "32869", "32872", "32877", "32878", "32885", "32886", "32887", "32890",
    "32891", "32893", "32896", "32897", "32898", "33503", "33508", "33509", "33510", "33511", "33523", "33524", "33525", "33526",
    "33527", "33530", "33534", "33537", "33539", "33540", "33541", "33542", "33543", "33544", "33545", "33547", "33548", "33549",
    "33550", "33556", "33558", "33559", "33563", "33564", "33565", "33566", "33567", "33568", "33569", "33570", "33571", "33572",
    "33573", "33574", "33575", "33576", "33578", "33579", "33583", "33584", "33586", "33587", "33592", "33593", "33594", "33595",
    "33596", "33598", "33601", "33602", "33603", "33604", "33605", "33606", "33607", "33608", "33609", "33610", "33611", "33612",
    "33613", "33614", "33615", "33616", "33617", "33618", "33619", "33620", "33621", "33622", "33623", "33624", "33625", "33626",
    "33629", "33630", "33631", "33633", "33634", "33635", "33637", "33646", "33647", "33650", "33651", "33655", "33660", "33661",
    "33662", "33663", "33664", "33672", "33673", "33674", "33675", "33677", "33679", "33680", "33681", "33682", "33684", "33685",
    "33686", "33687", "33688", "33689", "33690", "33694", "33701", "33702", "33703", "33704", "33705", "33706", "33707", "33708",
    "33709", "33710", "33711", "33712", "33713", "33714", "33715", "33716", "33729", "33730", "33731", "33732", "33733", "33734",
    "33736", "33737", "33738", "33740", "33741", "33742", "33743", "33744", "33747", "33755", "33756", "33757", "33758", "33759",
    "33760", "33761", "33762", "33763", "33764", "33765", "33766", "33767", "33769", "33770", "33771", "33772", "33773", "33774",
    "33775", "33776", "33777", "33778", "33779", "33780", "33781", "33782", "33784", "33785", "33786", "33801", "33802", "33803",
    "33804", "33805", "33806", "33807", "33809", "33810", "33811", "33812", "33813", "33815", "33820", "33823", "33827", "33830",
    "33831", "33835", "33836", "33837", "33838", "33839", "33840", "33841", "33843", "33844", "33845", "33846", "33847", "33848",
    "33849", "33850", "33851", "33853", "33854", "33855", "33856", "33858", "33859", "33860", "33863", "33867", "33868", "33877",
    "33880", "33881", "33882", "33883", "33884", "33885", "33888", "33896", "33897", "33898", "34201", "34202", "34203", "34204",
    "34205", "34206", "34207", "34208", "34209", "34210", "34211", "34212", "34215", "34216", "34217", "34218", "34219", "34220",
    "34221", "34222", "34223", "34228", "34229", "34230", "34231", "34232", "34233", "34234", "34235", "34236", "34237", "34238",
    "34239", "34240", "34241", "34242", "34243", "34249", "34250", "34251", "34260", "34264", "34270", "34272", "34274", "34275",
    "34276", "34277", "34278", "34280", "34281", "34282", "34284", "34285", "34286", "34287", "34288", "34289", "34290", "34291",
    "34292", "34293", "34295", "34601", "34602", "34603", "34604", "34605", "34606", "34607", "34608", "34609", "34610", "34611",
    "34613", "34614", "34636", "34637", "34638", "34639", "34652", "34653", "34654", "34655", "34656", "34660", "34661", "34667",
    "34668", "34669", "34673", "34674", "34677", "34679", "34680", "34681", "34682", "34683", "34684", "34685", "34688", "34689",
    "34690", "34691", "34692", "34695", "34697", "34698", "34734", "34739", "34740", "34741", "34742", "34743", "34744", "34745",
    "34746", "34747", "34758", "34759", "34760", "34761", "34769", "34770", "34771", "34772", "34773", "34777", "34778", "34786",
    "34787",
    "33834", "33865", "33873", "33890", "33946", "33947", "33948", "33950", "33952", "33953", "33954", "33980", "33981", "33983", "34224", "34269", "34714"
  ]
};
