import axios from 'axios';

const BASEURL = 'https://anilibria.top/api/v1/anime';

// Anime catalog выфовьоыф

export const fetchAnimes = async (
    limit = '', 
    selectedGenres = '', 
    selectedSeasons = '', 
    minYear = '', 
    maxYear = '', 
    selectedAgeRatings = '', 
    selectedStatuses = '', 
    selectedTypes = '', 
    selectedSort = '', 
    selectedSearch = ''
  ) => {
    try {
        const response = await axios.get(
          `${BASEURL}/catalog/releases?
          limit=${limit}&
          f[seasons]=${selectedSeasons}&
          f[years][from_year]=${minYear}&
          f[years][to_year]=${maxYear}&
          f[age_ratings]=${selectedAgeRatings}&
          f[publish_statuses]=${selectedStatuses}&
          f[genres]=${selectedGenres}&
          f[types]=${selectedTypes}&
          f[sorting]=${selectedSort}&
          f[search]=${selectedSearch}
          ` 
        );
        return response.data.data;
    } catch (error) {
        console.error('Anime catalog error: ' + error);
        throw error;
    } finally {
    }
};

// Anime information

export const fetchAnimeInfo = async () => {
  try {
    const [genresResponse, agesRatingResponse, typesResponse, yearsResponse, seasonsResponse, publishStatusesResponse, sortingResponse] = await Promise.all([
      axios.get(`${BASEURL}/catalog/references/genres`),
      axios.get(`${BASEURL}/catalog/references/age-ratings`),
      axios.get(`${BASEURL}/catalog/references/types`),
      axios.get(`${BASEURL}/catalog/references/years`),
      axios.get(`${BASEURL}/catalog/references/seasons`),
      axios.get(`${BASEURL}/catalog/references/publish-statuses`),
      axios.get(`${BASEURL}/catalog/references/sorting`),
    ]);
    return {
      genres: genresResponse.data,
      agesRating: agesRatingResponse.data,
      types: typesResponse.data,
      years: yearsResponse.data,
      seasons: seasonsResponse.data,
      publishStatuses: publishStatusesResponse.data,
      sorting: sortingResponse.data
    };
  } catch (error) {
    console.error('Info fetch error:', error.message);
    throw error;
  }
};

// Anime search

export const fetchSearchTitles = async (query) => {
  try {
    const response = await axios.get(`https://anilibria.top/api/v1/app/search/releases?query=${query}`);
    return response.data;
  } catch (error) {
    console.error('Search fetch error:', error.message);
    throw error;
  }
};

// Anime ID

export const fetchTitle = async (searchAnimeId) => {
  try {
    const response = await axios.get(`https://anilibria.top/api/v1/anime/releases/${searchAnimeId && searchAnimeId}`)
    return response.data
  } catch (error) {
      console.log('Anime ID fetch error: ' + error.message);
  } finally {
  }
}

// Random Title 

export const fetchRandomTitle = async () => {
  try {
    const response = await axios.get(`${BASEURL}/releases/random`)
    return response.data
  } catch (error) {
      console.log('Random Title fetch error: ' + error.message);
  } finally {
  }
}