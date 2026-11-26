// data.js — All figures for "Brazil in Numbers".
// Every number below comes from a named public source listed in SOURCES.
// No figure here is invented: values are rounded from the cited publications.
// Units: population in millions unless noted; money in current US dollars.
"use strict";

const BRAZIL = {
  meta: {
    country: "Brazil",
    countryPt: "Brasil",
    capital: "Brasília",
    language: "Portuguese",
    currency: "Brazilian real (BRL)",
    areaKm2: 8514877,
    states: 27, // 26 states + Federal District
    regions: 5,
    siteName: "Brazil in Numbers",
    updated: "26 November 2026",
  },

  // Headline indicators (World Bank, World Development Indicators, 2024
  // unless a different year is shown).
  kpis: [
    { id: "population", label: "Population", value: 212.0, unit: "million",
      year: 2024, source: "World Bank WDI",
      note: "7th most populous country in the world" },
    { id: "gdp", label: "GDP", value: 2.19, unit: "trillion US$",
      year: 2024, source: "World Bank WDI",
      note: "10th largest economy in the world" },
    { id: "gdpPerCapita", label: "GDP per capita", value: 10311, unit: "US$",
      year: 2024, source: "World Bank WDI",
      note: "Upper-middle-income economy" },
    { id: "gdpGrowth", label: "GDP growth", value: 3.4, unit: "% per year",
      year: 2024, source: "World Bank WDI",
      note: "Third straight year above 3%" },
    { id: "lifeExpectancy", label: "Life expectancy", value: 76.0, unit: "years",
      year: 2024, source: "World Bank WDI",
      note: "At birth, both sexes" },
    { id: "urban", label: "Urban population", value: 87.9, unit: "%",
      year: 2024, source: "World Bank WDI",
      note: "Share of total population" },
    { id: "unemployment", label: "Unemployment", value: 6.0, unit: "%",
      year: 2025, source: "World Bank WDI",
      note: "Modelled ILO estimate" },
    { id: "inflation", label: "Inflation (CPI)", value: 4.4, unit: "% per year",
      year: 2024, source: "World Bank WDI",
      note: "Consumer prices, annual" },
  ],

  // Population, millions — World Bank WDI (UN World Population Prospects).
  populationSeries: [
    { year: 2000, value: 174.5 }, { year: 2005, value: 186.1 },
    { year: 2010, value: 196.0 }, { year: 2015, value: 204.5 },
    { year: 2020, value: 211.8 }, { year: 2021, value: 212.6 },
    { year: 2022, value: 213.4 }, { year: 2023, value: 211.1 },
    { year: 2024, value: 212.0 },
  ],

  // States + Federal District. Population: IBGE Census 2022 (rounded to
  // nearest 0.1 million). Area: IBGE, km2. Capitals as officially listed.
  states: [
    { name: "São Paulo", abbr: "SP", region: "Southeast", capital: "São Paulo",
      pop: 44.4, area: 248219, density: 179 },
    { name: "Minas Gerais", abbr: "MG", region: "Southeast", capital: "Belo Horizonte",
      pop: 20.5, area: 586522, density: 35 },
    { name: "Rio de Janeiro", abbr: "RJ", region: "Southeast", capital: "Rio de Janeiro",
      pop: 16.1, area: 43780, density: 367 },
    { name: "Bahia", abbr: "BA", region: "Northeast", capital: "Salvador",
      pop: 14.1, area: 564733, density: 25 },
    { name: "Paraná", abbr: "PR", region: "South", capital: "Curitiba",
      pop: 11.4, area: 199298, density: 57 },
    { name: "Rio Grande do Sul", abbr: "RS", region: "South", capital: "Porto Alegre",
      pop: 10.9, area: 281730, density: 39 },
    { name: "Pernambuco", abbr: "PE", region: "Northeast", capital: "Recife",
      pop: 9.1, area: 98311, density: 92 },
    { name: "Ceará", abbr: "CE", region: "Northeast", capital: "Fortaleza",
      pop: 8.8, area: 148894, density: 59 },
    { name: "Pará", abbr: "PA", region: "North", capital: "Belém",
      pop: 8.1, area: 1247955, density: 7 },
    { name: "Santa Catarina", abbr: "SC", region: "South", capital: "Florianópolis",
      pop: 7.6, area: 95736, density: 80 },
    { name: "Goiás", abbr: "GO", region: "Central-West", capital: "Goiânia",
      pop: 7.1, area: 340111, density: 21 },
    { name: "Maranhão", abbr: "MA", region: "Northeast", capital: "São Luís",
      pop: 6.8, area: 331937, density: 20 },
    { name: "Amazonas", abbr: "AM", region: "North", capital: "Manaus",
      pop: 3.9, area: 1559159, density: 3 },
    { name: "Espírito Santo", abbr: "ES", region: "Southeast", capital: "Vitória",
      pop: 3.8, area: 46095, density: 83 },
    { name: "Mato Grosso", abbr: "MT", region: "Central-West", capital: "Cuiabá",
      pop: 3.7, area: 903207, density: 4 },
    { name: "Rio Grande do Norte", abbr: "RN", region: "Northeast", capital: "Natal",
      pop: 3.3, area: 52791, density: 63 },
    { name: "Piauí", abbr: "PI", region: "Northeast", capital: "Teresina",
      pop: 3.3, area: 251578, density: 13 },
    { name: "Alagoas", abbr: "AL", region: "Northeast", capital: "Maceió",
      pop: 3.1, area: 27778, density: 113 },
    { name: "Distrito Federal", abbr: "DF", region: "Central-West", capital: "Brasília",
      pop: 2.8, area: 5760, density: 489 },
    { name: "Mato Grosso do Sul", abbr: "MS", region: "Central-West", capital: "Campo Grande",
      pop: 2.8, area: 357146, density: 8 },
    { name: "Sergipe", abbr: "SE", region: "Northeast", capital: "Aracaju",
      pop: 2.2, area: 21915, density: 101 },
    { name: "Rondônia", abbr: "RO", region: "North", capital: "Porto Velho",
      pop: 1.6, area: 237765, density: 7 },
    { name: "Tocantins", abbr: "TO", region: "North", capital: "Palmas",
      pop: 1.5, area: 277721, density: 5 },
    { name: "Acre", abbr: "AC", region: "North", capital: "Rio Branco",
      pop: 0.8, area: 164124, density: 5 },
    { name: "Amapá", abbr: "AP", region: "North", capital: "Macapá",
      pop: 0.7, area: 142829, density: 5 },
    { name: "Roraima", abbr: "RR", region: "North", capital: "Boa Vista",
      pop: 0.6, area: 224301, density: 3 },
    { name: "Paraíba", abbr: "PB", region: "Northeast", capital: "João Pessoa",
      pop: 4.0, area: 56470, density: 70 },
  ],

  // Five macro-regions — population shares from IBGE Census 2022.
  regions: [
    { name: "Southeast", states: 4, popShare: 41.8, areaShare: 10.9,
      note: "São Paulo, Rio, Minas Gerais, Espírito Santo — industry & finance" },
    { name: "Northeast", states: 9, popShare: 26.9, areaShare: 18.3,
      note: "Bahia to Maranhão — coast, sugar cane, tourism" },
    { name: "South", states: 3, popShare: 14.8, areaShare: 6.8,
      note: "Paraná, Santa Catarina, Rio Grande do Sul — grain & industry" },
    { name: "North", states: 7, popShare: 8.5, areaShare: 45.3,
      note: "Amazonas, Pará and the Amazon rainforest" },
    { name: "Central-West", states: 4, popShare: 8.0, areaShare: 18.9,
      note: "Mato Grosso & Goiás — soy, corn and cattle heartland" },
  ],

  // GDP, current US$ trillion — World Bank WDI.
  gdpSeries: [
    { year: 2010, value: 2.21 }, { year: 2015, value: 1.80 },
    { year: 2018, value: 1.92 }, { year: 2019, value: 1.88 },
    { year: 2020, value: 1.48 }, { year: 2021, value: 1.67 },
    { year: 2022, value: 1.95 }, { year: 2023, value: 2.17 },
    { year: 2024, value: 2.19 },
  ],

  // Real GDP growth, % per year — World Bank WDI.
  growthSeries: [
    { year: 2020, value: -3.3 }, { year: 2021, value: 5.0 },
    { year: 2022, value: 3.0 }, { year: 2023, value: 3.2 },
    { year: 2024, value: 3.4 },
  ],

  // Agriculture 2024 — FAO FAOSTAT (calendar year) and IBGE LSPA.
  crops: [
    { name: "Sugar cane", production: 759.7, unit: "million t", worldRank: 1,
      worldShare: 39.2, source: "FAO FAOSTAT 2024" },
    { name: "Soybeans", production: 144.5, unit: "million t", worldRank: 1,
      worldShare: 36.3, source: "FAO FAOSTAT 2024" },
    { name: "Maize (corn)", production: 115.0, unit: "million t", worldRank: 3,
      worldShare: 9.4, source: "FAO FAOSTAT 2024" },
    { name: "Coffee (green)", production: 3.39, unit: "million t", worldRank: 1,
      worldShare: 30.0, source: "FAO FAOSTAT 2024" },
    { name: "All grains (harvest)", production: 299.6, unit: "million t",
      worldRank: null, worldShare: null, source: "IBGE LSPA, Apr 2024 estimate" },
  ],

  // Merchandise exports 2024, US$ billion — UN Comtrade via WTO / Secex.
  exports: [
    { product: "Crude petroleum", value: 44.8, share: 13.3 },
    { product: "Soybeans", value: 42.9, share: 12.7 },
    { product: "Iron ore", value: 29.9, share: 8.9 },
    { product: "Raw sugar", value: 18.6, share: 5.5 },
    { product: "Coffee", value: 12.0, share: 3.6 },
    { product: "Beef (frozen)", value: 10.1, share: 3.0 },
    { product: "Poultry meat", value: 9.1, share: 2.7 },
    { product: "Maize (corn)", value: 8.2, share: 2.4 },
  ],
  exportTotal: { value: 337.0, unit: "US$ billion", year: 2024,
    imports: 278.0, surplus: 59.0, source: "WTO / Secex 2024" },

  exportDestinations: [
    { country: "China", value: 94.4, share: 28.0 },
    { country: "United States", value: 40.9, share: 12.1 },
    { country: "Argentina", value: 13.8, share: 4.1 },
    { country: "Netherlands", value: 11.8, share: 3.5 },
    { country: "Rest of world", value: 176.1, share: 52.3 },
  ],

  // Amazon deforestation, Legal Amazon, km2 per Aug–Jul year — INPE PRODES.
  deforestationSeries: [
    { year: 2019, value: 10129 }, { year: 2020, value: 10851 },
    { year: 2021, value: 13038 }, { year: 2022, value: 10509 },
    { year: 2023, value: 9064 }, { year: 2024, value: 6288 },
    { year: 2025, value: 5796 },
  ],
  amazonFacts: [
    { label: "Legal Amazon area", value: "5.0 million km²",
      note: "About 59% of Brazil's territory" },
    { label: "Amazon biome in Brazil", value: "4.2 million km²",
      note: "About 60% of the whole Amazon rainforest" },
    { label: "2024 deforestation", value: "6,288 km²",
      note: "Lowest in 9 years; −30.6% vs 2023 (INPE PRODES)" },
    { label: "2025 deforestation", value: "5,796 km²",
      note: "Lowest since 2014; −11% vs 2024 (INPE PRODES)" },
    { label: "Zero-deforestation target", value: "2030",
      note: "Federal government commitment" },
  ],

  // Electricity mix 2024, % of generation — EPE, Brazilian Energy Balance 2025.
  energyMix: [
    { source: "Hydro", share: 55.3, renewable: true },
    { source: "Wind", share: 14.1, renewable: true },
    { source: "Solar", share: 9.3, renewable: true },
    { source: "Biomass", share: 8.5, renewable: true },
    { source: "Natural gas", share: 8.0, renewable: false },
    { source: "Coal", share: 1.5, renewable: false },
    { source: "Nuclear", share: 1.5, renewable: false },
    { source: "Other", share: 1.8, renewable: false },
  ],
  energyFacts: [
    { label: "Renewable share of electricity", value: "88.2%",
      note: "EPE BEN 2025 — one of the cleanest grids in the G20" },
    { label: "Electricity supply", value: "762.9 TWh",
      note: "2024, up 5.5% on 2023 (EPE BEN 2025)" },
    { label: "Renewables in total energy", value: "50%",
      note: "2024, vs ~14% world average (EPE)" },
    { label: "Wind + solar share", value: "23.4%",
      note: "2024, up from 5.8% in 2016 (EPE / Ember)" },
  ],

  // Sources cited on the Data page.
  SOURCES: [
    { org: "World Bank — World Development Indicators",
      what: "Population, GDP, GDP per capita, growth, life expectancy, urban share, unemployment, inflation",
      year: "2024 (unemployment 2025)", url: "https://data.worldbank.org/country/brazil" },
    { org: "IBGE — Brazilian Institute of Geography and Statistics",
      what: "2022 Census state populations; LSPA 2024 grain harvest estimate (299.6 Mt)",
      year: "2022 / 2024", url: "https://www.ibge.gov.br/en/" },
    { org: "FAO — FAOSTAT, Crops and livestock products",
      what: "2024 production: sugar cane 759.7 Mt, soybeans 144.5 Mt, maize 115.0 Mt, coffee 3.39 Mt; world shares and ranks",
      year: "2024", url: "https://www.fao.org/faostat/en/#data/QCL" },
    { org: "INPE — PRODES satellite monitoring",
      what: "Annual deforestation in the Legal Amazon, August–July years 2019–2025",
      year: "2019–2025", url: "https://www.gov.br/inpe/" },
    { org: "EPE — Brazilian Energy Balance 2025 (BEN 2025)",
      what: "Electricity mix 2024: hydro 55.3%, wind 14.1%, solar 9.3%; renewables 88.2% of electricity; 762.9 TWh supply",
      year: "2024", url: "https://www.epe.gov.br/en" },
    { org: "WTO / Secex (Brazilian foreign trade secretariat)",
      what: "Merchandise exports 2024: US$ 337.0 bn; imports US$ 278.0 bn; top products and destinations",
      year: "2024", url: "https://www.gov.br/mdic/" },
  ],
};

// Expose for browsers (plain <script> tags, no modules, no network).
if (typeof window !== "undefined") window.BRAZIL = BRAZIL;
