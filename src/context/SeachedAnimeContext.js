import { createContext, useContext, useState } from 'react';
import { fetchSearchTitles } from '../API/animeApi';

const SearchedAnimeContext = createContext();
export const useSeachedAnime = () => useContext(SearchedAnimeContext);

export const SearchedAnimeProvider = ({ children }) => {
  const [searchTitles, setSearchTitles] = useState([]);
  const [inputText, setInputText] = useState('');

  const fetchSearch = async () => {
    try {
      const data = await fetchSearchTitles(inputText);
      setSearchTitles(data);
    } catch (error) {
      // ...
    }
  };

  return (
    <SearchedAnimeContext.Provider
      value={{ searchTitles, setSearchTitles, fetchSearchTitles: fetchSearch, inputText, setInputText }}
    >
      {children}
    </SearchedAnimeContext.Provider>
  );
};