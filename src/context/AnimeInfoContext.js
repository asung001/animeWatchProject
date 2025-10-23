import { createContext, useContext, useEffect, useState } from 'react';
import { fetchAnimeInfo } from '../API/animeApi';

const AnimeInfoContext = createContext();
export const useAnimeInfo = () => useContext(AnimeInfoContext);

export const AnimeInfoProvider = ({ children }) => {
  const [genresList, setGenresList] = useState([]);
  const [agesRating, setAgesRating] = useState([]);
  const [types, setTypes] = useState([]);
  const [years, setYears] = useState([]);
  const [seasons, setSeasons] = useState([]);
  const [publishStatuses, setPublishStatuses] = useState([]);
  const [sorting, setSorting] = useState()
  const [selectedSort, setSelectedSort] = useState('FRESH_AT_DESC')
  const [selectedSearch, setSelectedSearch] = useState('')

  useEffect(() => {
    const loadAnimeInfo = async () => {
      try {
        const { genres, agesRating, types, years, seasons, publishStatuses, sorting } = await fetchAnimeInfo();
        setGenresList(genres);
        setAgesRating(agesRating);
        setTypes(types);
        setYears(years);
        setSeasons(seasons);
        setPublishStatuses(publishStatuses);
        setSorting(sorting)
      } catch (error) {
        // ...
      }
    };
    loadAnimeInfo();
  }, []);

  const [minYear, setMinYear] = useState(null)
  const [maxYear, setMaxYear] = useState(null)

  const toggleOption = (optionValue, setList) => {
    setList((prevOption) =>
      prevOption.map((o) => {
        const keyValue =  o.name || o.label || o.value; // Получаем значение ключа
        return keyValue === optionValue ? { ...o, selected: !o.selected } : o;
      })
    );
  };

  const toggleSortOption = (sortOption) => {
    setSelectedSort(sortOption.value)
  }



  return (
    <AnimeInfoContext.Provider value={
      { genresList, 
        agesRating, 
        types, 
        years, 
        seasons, 
        publishStatuses, 
        minYear,
        maxYear,
        sorting,
        selectedSort,
        selectedSearch,
        setGenresList, 
        setAgesRating, 
        setTypes, 
        setYears, 
        setSeasons, 
        setPublishStatuses,
        setMinYear, 
        setMaxYear,
        setSelectedSearch,
        toggleSortOption,
        toggleOption }
      }
    >
      {children}
    </AnimeInfoContext.Provider>
  );
};