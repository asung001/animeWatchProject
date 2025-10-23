import { useAnime } from "../context/AnimeContext";
import TitleFromCatalog from "../component/CatalogComponents/TitleFromCatalog/TitleFromCatalog";
import CatalogSideMenu from "../component/CatalogComponents/CatologSideMenu/CatalogSideMenu";
import CatalogHeader from "../component/CatalogComponents/CatalogHeader/CatalogHeader";
import { useEffect } from "react";
import axios from "axios";

const AnimeList = () => {
  const { animes, selectedGenres } = useAnime()

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get('https://vn5614.tigerlips.org/720/2147392663.mp4?md5=IyFpOIHjR5UR0YBPfymQGA&time=1753018394')
        console.log(response.data)
      } catch (error) {
        console.log(error)
      }
    }
    fetch()
  }, [])

  return (
    <div className="content__anime">
      <CatalogHeader />

      {animes.length && 
      animes.map(anime=> 
        <TitleFromCatalog key={anime.id} anime={anime} /> 
      )}

      <CatalogSideMenu selectedGenres={selectedGenres} />
    </div>
  );
};

export default AnimeList;