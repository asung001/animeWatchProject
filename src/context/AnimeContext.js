import { useState, useEffect, useMemo, createContext, useContext } from "react";
import { useAnimeInfo } from "./AnimeInfoContext";
import { fetchAnimes } from "../API/animeApi";

const AnimeContext = createContext();
export const useAnime = () => useContext(AnimeContext);

export const AnimeProvider = ({ children }) => {
  const { genresList, agesRating, types, seasons, publishStatuses, minYear, maxYear, selectedSort, selectedSearch } = useAnimeInfo();
  const [animes, setAnimes] = useState([]);
  const [limit, setLimit] = useState(50);

  let selectedGenres = genresList.filter((genre) => genre.selected).map((genre) => genre.id).join(",")
  let selectedAges = agesRating.filter((age) => age.selected).map((age) => age.value).join(",")
  let selectedTypes = types.filter((type) => type.selected).map((type) => type.value).join(",")
  let selectedSeasons = seasons.filter((season) => season.selected).map((season) => season.value).join(",")
  let selectedPublishStatuses = publishStatuses.filter((status) => status.selected).map((status) => status.value).join(",")

  useEffect(() => {
    const loadAnimes = async () => {
      try {
        const data = await fetchAnimes(limit, selectedGenres,  selectedSeasons, minYear, maxYear, selectedAges, selectedPublishStatuses, selectedTypes, selectedSort, selectedSearch);
        setAnimes(data);
      } catch (error) {
        console.error("Error loading animes:", error);
      }
    };
    loadAnimes();
  }, [limit, selectedGenres, selectedAges, selectedTypes, selectedSeasons, selectedPublishStatuses, minYear, maxYear, selectedSort, selectedSearch, genresList]);

  return (
    <AnimeContext.Provider value={{ animes, setLimit, selectedGenres }}>
      {children}
    </AnimeContext.Provider>
  );
};