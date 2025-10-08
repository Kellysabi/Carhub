// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface SelectOption {
  title: string;
  value: string;
}

export interface FooterLink {
  title: string;
  url: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

// ============================================================================
// CAR MANUFACTURERS
// ============================================================================

export const manufacturers = [
  "Acura",
  "Alfa Romeo",
  "Aston Martin",
  "Audi",
  "Bentley",
  "BMW",
  "Buick",
  "Cadillac",
  "Chevrolet",
  "Chrysler",
  "Citroen",
  "Dodge",
  "Ferrari",
  "Fiat",
  "Ford",
  "GMC",
  "Honda",
  "Hyundai",
  "Infiniti",
  "Jaguar",
  "Jeep",
  "Kia",
  "Lamborghini",
  "Land Rover",
  "Lexus",
  "Lincoln",
  "Maserati",
  "Mazda",
  "McLaren",
  "Mercedes-Benz",
  "MINI",
  "Mitsubishi",
  "Nissan",
  "Porsche",
  "Ram",
  "Rolls-Royce",
  "Subaru",
  "Tesla",
  "Toyota",
  "Volkswagen",
  "Volvo",
] as const;

export type Manufacturer = typeof manufacturers[number];

// ============================================================================
// YEAR OPTIONS
// ============================================================================

/**
 * Generate year options dynamically from start year to current year
 * @param startYear - The earliest year to include
 * @returns Array of year options
 */
export const generateYearOptions = (startYear: number = 2015): SelectOption[] => {
  const currentYear = new Date().getFullYear();
  const years: SelectOption[] = [{ title: "Year", value: "" }];
  
  for (let year = startYear; year <= currentYear; year++) {
    years.push({
      title: year.toString(),
      value: year.toString(),
    });
  }
  
  return years;
};

// Static year options (if you prefer not to use dynamic generation)
export const yearsOfProduction: SelectOption[] = [
  { title: "Year", value: "" },
  { title: "2015", value: "2015" },
  { title: "2016", value: "2016" },
  { title: "2017", value: "2017" },
  { title: "2018", value: "2018" },
  { title: "2019", value: "2019" },
  { title: "2020", value: "2020" },
  { title: "2021", value: "2021" },
  { title: "2022", value: "2022" },
  { title: "2023", value: "2023" },
  { title: "2024", value: "2024" },
  { title: "2025", value: "2025" },
];

// ============================================================================
// FUEL TYPE OPTIONS
// ============================================================================

export const fuelTypes: SelectOption[] = [
  {
    title: "Fuel",
    value: "",
  },
  {
    title: "Gas",
    value: "gas", // Lowercase for API consistency
  },
  {
    title: "Diesel",
    value: "diesel",
  },
  {
    title: "Electricity",
    value: "electricity",
  },
];

// Legacy export for backward compatibility
export const fuels = fuelTypes;

// ============================================================================
// FOOTER LINKS
// ============================================================================

export const footerLinks: FooterSection[] = [
  {
    title: "About",
    links: [
      { title: "How it works", url: "/" },
      { title: "Featured", url: "/" },
      { title: "Partnership", url: "/" },
      { title: "Business Relation", url: "/" }, // Fixed typo: "Bussiness" -> "Business"
    ],
  },
  {
    title: "Company",
    links: [
      { title: "Events", url: "/" },
      { title: "Blog", url: "/" },
      { title: "Podcast", url: "/" },
      { title: "Invite a friend", url: "/" },
    ],
  },
  {
    title: "Socials",
    links: [
      { title: "Discord", url: "/" },
      { title: "Instagram", url: "/" },
      { title: "Twitter", url: "/" },
      { title: "Facebook", url: "/" },
    ],
  },
];

// ============================================================================
// CAR SPECIFICATIONS
// ============================================================================

export const carSpecLabels = {
  city_mpg: "City MPG",
  class: "Class",
  combination_mpg: "Combined MPG",
  cylinders: "Cylinders",
  displacement: "Displacement",
  drive: "Drive Type",
  fuel_type: "Fuel Type",
  highway_mpg: "Highway MPG",
  make: "Make",
  model: "Model",
  transmission: "Transmission",
  year: "Year",
} as const;

// ============================================================================
// COMMON MODELS BY MANUFACTURER (for search suggestions)
// ============================================================================

export const popularModels: Record<string, string[]> = {
  "Toyota": ["Camry", "Corolla", "RAV4", "Highlander", "Tacoma", "Prius"],
  "Honda": ["Civic", "Accord", "CR-V", "Pilot", "Odyssey"],
  "Ford": ["F-150", "Mustang", "Explorer", "Escape", "Edge"],
  "Chevrolet": ["Silverado", "Equinox", "Malibu", "Traverse", "Tahoe"],
  "Mercedes-Benz": ["C-Class", "E-Class", "S-Class", "GLE", "GLC"],
  "BMW": ["3 Series", "5 Series", "X3", "X5", "7 Series"],
  "Audi": ["A4", "A6", "Q5", "Q7", "A3"],
  "Tesla": ["Model 3", "Model S", "Model X", "Model Y"],
};

// ============================================================================
// VALIDATION CONSTANTS
// ============================================================================

export const VALIDATION = {
  MIN_MODEL_LENGTH: 2,
  MAX_MODEL_LENGTH: 50,
  MIN_YEAR: 1900,
  MAX_YEAR: new Date().getFullYear() + 1,
} as const;

// ============================================================================
// API CONSTANTS
// ============================================================================

export const API_CONSTANTS = {
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 50,
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutes in milliseconds
} as const;