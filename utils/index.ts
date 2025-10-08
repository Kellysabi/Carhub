import { CarProps, FilterProps } from "@types";

// ============================================================================
// CONFIGURATION
// ============================================================================

const API_CONFIG = {
  BASE_URL: 'https://cars-by-api-ninjas.p.rapidapi.com/v1/cars',
  HOST: 'cars-by-api-ninjas.p.rapidapi.com',
  MIN_MODEL_LENGTH: 2, // Minimum characters for model search
  REQUEST_TIMEOUT: 10000, // 10 seconds
} as const;

const RENTAL_CONFIG = {
  BASE_PRICE_PER_DAY: 50,
  MILEAGE_FACTOR: 0.1,
  AGE_FACTOR: 0.05,
} as const;

// ============================================================================
// RENTAL CALCULATIONS
// ============================================================================

/**
 * Calculate the rental price per day for a car based on city MPG and year
 * @param city_mpg - City miles per gallon
 * @param year - Year of manufacture
 * @returns Daily rental price as a string
 */
export const calculateCarRent = (city_mpg: number, year: number): string => {
  const { BASE_PRICE_PER_DAY, MILEAGE_FACTOR, AGE_FACTOR } = RENTAL_CONFIG;
  
  const currentYear = new Date().getFullYear();
  const carAge = Math.max(0, currentYear - year); // Prevent negative ages
  
  const mileageRate = city_mpg * MILEAGE_FACTOR;
  const ageRate = carAge * AGE_FACTOR;
  const rentalRatePerDay = BASE_PRICE_PER_DAY + mileageRate + ageRate;

  return rentalRatePerDay.toFixed(0);
};

// ============================================================================
// URL PARAMETER UTILITIES
// ============================================================================

/**
 * Update URL search parameters with a new value
 * @param type - Parameter name
 * @param value - Parameter value
 * @returns New pathname with updated search params
 */
export const updateSearchParams = (type: string, value: string): string => {
  const searchParams = new URLSearchParams(window.location.search);
  searchParams.set(type, value);
  
  return `${window.location.pathname}?${searchParams.toString()}`;
};

/**
 * Delete a specific search parameter from the URL
 * @param type - Parameter name to delete
 * @returns New pathname with the parameter removed
 */
export const deleteSearchParams = (type: string): string => {
  const searchParams = new URLSearchParams(window.location.search);
  searchParams.delete(type.toLowerCase());
  
  const queryString = searchParams.toString();
  return queryString 
    ? `${window.location.pathname}?${queryString}`
    : window.location.pathname;
};

// ============================================================================
// API UTILITIES
// ============================================================================

/**
 * Build the API request URL with filters
 * @param filters - Filter parameters
 * @returns Configured URL object
 */
const buildApiUrl = (filters: FilterProps): URL => {
  const { manufacturer, year, model, fuel } = filters;
  const url = new URL(API_CONFIG.BASE_URL);
  
  // Add parameters only if they have valid values
  if (manufacturer && manufacturer.trim() !== '') {
    url.searchParams.append('make', manufacturer.toLowerCase());
  }
  
  if (year && year.toString().trim() !== '') {
    url.searchParams.append('year', year.toString());
  }
  
  // Only add model if it meets minimum length requirement
  if (model && model.trim().length >= API_CONFIG.MIN_MODEL_LENGTH) {
    url.searchParams.append('model', model.trim().toLowerCase());
  }
  
  if (fuel && fuel.trim() !== '') {
    url.searchParams.append('fuel_type', fuel.toLowerCase());
  }
  
  return url;
};

/**
 * Get API headers for the request
 * @returns Headers object
 */
const getApiHeaders = (): HeadersInit => {
  const apiKey = process.env.NEXT_PUBLIC_RAPID_API_KEY;
  
  if (!apiKey) {
    console.warn('⚠️ NEXT_PUBLIC_RAPID_API_KEY is not set in environment variables');
  }
  
  return {
    "X-RapidAPI-Key": apiKey || "",
    "X-RapidAPI-Host": API_CONFIG.HOST,
  };
};

/**
 * Handle API errors and provide meaningful error messages
 * @param response - Fetch response object
 * @param url - Request URL
 */
const handleApiError = async (response: Response, url: string): Promise<void> => {
  console.error(`❌ API Error: ${response.status} ${response.statusText}`);
  console.error('Request URL:', url);
  
  try {
    const errorData = await response.json();
    console.error('Error details:', errorData);
  } catch {
    const errorText = await response.text();
    console.error('Error response:', errorText || 'No error details available');
  }
};

/**
 * Fetch cars from the API based on filters
 * @param filters - Object containing manufacturer, year, model, limit, and fuel type
 * @returns Array of car objects
 */
export async function fetchCars(filters: FilterProps): Promise<CarProps[]> {
  try {
    const url = buildApiUrl(filters);
    
    // Log request details in development
    if (process.env.NODE_ENV === 'development') {
      console.log('🚗 Fetching cars with filters:', {
        ...filters,
        modelLength: filters.model?.length || 0,
      });
      console.log('📡 API Request URL:', url.toString());
    }
    
    const headers = getApiHeaders();
    
    // Add timeout to prevent hanging requests
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.REQUEST_TIMEOUT);
    
    const response = await fetch(url.toString(), {
      headers,
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    // Handle non-OK responses
    if (!response.ok) {
      await handleApiError(response, url.toString());
      return [];
    }
    
    const result: CarProps[] = await response.json();
    
    // Log results in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ Fetched ${result.length} car(s)`);
      
      if (result.length > 0 && result.length <= 3) {
        console.log('Sample results:', result.map(car => ({
          make: car.make,
          model: car.model,
          year: car.year,
        })));
      }
    }
    
    // Validate results
    if (!Array.isArray(result)) {
      console.error('❌ API returned invalid data format (expected array)');
      return [];
    }
    
    return result;
    
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        console.error('❌ Request timeout: API took too long to respond');
      } else {
        console.error('❌ Error fetching cars:', error.message);
      }
    } else {
      console.error('❌ Unknown error fetching cars:', error);
    }
    return [];
  }
}

// ============================================================================
// IMAGE UTILITIES
// ============================================================================

/**
 * Generate car image URL from Imagin Studio API
 * @param car - Car object containing make, model, and year
 * @param angle - Optional viewing angle for the car image
 * @returns Complete image URL as a string
 */
export const generateCarImageUrl = (car: CarProps, angle?: string): string => {
  const url = new URL("https://cdn.imagin.studio/getimage");
  const { make, model, year } = car;
  
  const apiKey = process.env.NEXT_PUBLIC_IMAGIN_API_KEY;
  
  if (!apiKey) {
    console.warn('⚠️ NEXT_PUBLIC_IMAGIN_API_KEY is not set');
  }
  
  url.searchParams.append('customer', apiKey || '');
  url.searchParams.append('make', make);
  url.searchParams.append('modelFamily', model.split(" ")[0]);
  url.searchParams.append('zoomType', 'fullscreen');
  url.searchParams.append('modelYear', `${year}`);
  
  if (angle) {
    url.searchParams.append('angle', angle);
  }

  return url.toString();
};

// ============================================================================
// VALIDATION UTILITIES
// ============================================================================

/**
 * Validate filter values before making API request
 * @param filters - Filter object to validate
 * @returns Object with isValid flag and error messages
 */
export const validateFilters = (filters: FilterProps): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];
  
  if (filters.model && filters.model.trim().length > 0 && 
      filters.model.trim().length < API_CONFIG.MIN_MODEL_LENGTH) {
    errors.push(`Model must be at least ${API_CONFIG.MIN_MODEL_LENGTH} characters`);
  }
  
  if (filters.year) {
    const yearNum = Number(filters.year);
    const currentYear = new Date().getFullYear();
    if (yearNum < 1900 || yearNum > currentYear + 1) {
      errors.push(`Year must be between 1900 and ${currentYear + 1}`);
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};