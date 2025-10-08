import { fetchCars } from "@utils";
import { HomeProps } from "@types";
import { fuels, yearsOfProduction } from "@constants";
import { CarCard, ShowMore, SearchBar, CustomFilter, Hero } from "@components";

// ============================================================================
// CONSTANTS
// ============================================================================

const DEFAULT_LIMIT = 10;
const DEFAULT_YEAR = 2022;

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Normalize search parameters with defaults
 * @param searchParams - URL search parameters
 * @returns Normalized filter object
 */
const normalizeSearchParams = (searchParams: HomeProps['searchParams']) => {
  return {
    manufacturer: searchParams.manufacturer || "",
    year: searchParams.year || DEFAULT_YEAR,
    fuel: searchParams.fuel || "",
    limit: searchParams.limit || DEFAULT_LIMIT,
    model: searchParams.model || "",
  };
};

/**
 * Generate unique key for car card
 * @param car - Car object
 * @param index - Array index as fallback
 * @returns Unique key string
 */
const generateCarKey = (car: any, index: number): string => {
  // Create a unique key from car properties
  const carId = `${car.make}-${car.model}-${car.year}-${car.cylinders || 'na'}-${index}`;
  return carId.toLowerCase().replace(/\s+/g, '-');
};

/**
 * Check if data is empty or invalid
 * @param data - Data to check
 * @returns Boolean indicating if data is empty
 */
const isDataEmpty = (data: any): boolean => {
  return !Array.isArray(data) || data.length === 0;
};

// ============================================================================
// COMPONENT
// ============================================================================

export default async function Home({ searchParams }: HomeProps) {
  // Normalize and validate search parameters
  const filters = normalizeSearchParams(searchParams);
  
  // Fetch cars with normalized parameters
  const allCars = await fetchCars(filters);
  
  // Calculate pagination info
  const currentLimit = filters.limit;
  const currentPage = Math.ceil(currentLimit / DEFAULT_LIMIT);
  const hasMoreResults = allCars.length >= currentLimit;
  
  // Check if we have data
  const hasNoCars = isDataEmpty(allCars);

  return (
    <main className='overflow-hidden'>
      <Hero />

      <div className='mt-12 padding-x padding-y max-width' id='discover'>
        {/* Header Section */}
        <div className='home__text-container'>
          <h1 className='text-4xl font-extrabold'>Car Catalogue</h1>
          <p>Explore the cars you might like</p>
        </div>

        {/* Filter Section */}
        <div className='home__filters'>
          <SearchBar />

          <div className='home__filter-container'>
            <CustomFilter title='fuel' options={fuels} />
            <CustomFilter title='year' options={yearsOfProduction} />
          </div>
        </div>

        {/* Results Section */}
        {!hasNoCars ? (
          <section>
            {/* Results Count */}
            <div className='mb-4'>
              <p className='text-sm text-gray-600'>
                Showing {allCars.length} {allCars.length === 1 ? 'car' : 'cars'}
                {filters.manufacturer && ` from ${filters.manufacturer}`}
                {filters.year && ` (${filters.year})`}
              </p>
            </div>

            {/* Car Cards Grid */}
            <div className='home__cars-wrapper'>
              {allCars.map((car, index) => (
                <CarCard 
                  key={generateCarKey(car, index)} 
                  car={car} 
                />
              ))}
            </div>

            {/* Show More Button */}
            {allCars.length > 0 && (
              <ShowMore
                pageNumber={currentPage}
                isNext={hasMoreResults}
              />
            )}
          </section>
        ) : (
          // Empty State
          <div className='home__error-container'>
            <h2 className='text-black text-xl font-bold'>Oops, no results</h2>
            <p className='mt-2 text-gray-600'>
              {filters.manufacturer || filters.model || filters.year !== DEFAULT_YEAR
                ? "No cars found matching your filters. Try adjusting your search criteria."
                : "No cars available at the moment. Please try again later."}
            </p>
            
            {/* Show active filters */}
            {(filters.manufacturer || filters.model || filters.fuel || filters.year !== DEFAULT_YEAR) && (
              <div className='mt-4 text-sm text-gray-500'>
                <p className='font-semibold'>Active filters:</p>
                <ul className='mt-2 space-y-1'>
                  {filters.manufacturer && (
                    <li>• Manufacturer: {filters.manufacturer}</li>
                  )}
                  {filters.model && (
                    <li>• Model: {filters.model}</li>
                  )}
                  {filters.year !== DEFAULT_YEAR && (
                    <li>• Year: {filters.year}</li>
                  )}
                  {filters.fuel && (
                    <li>• Fuel: {filters.fuel}</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}