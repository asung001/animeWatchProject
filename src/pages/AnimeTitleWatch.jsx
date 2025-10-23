import { Link, useParams } from "react-router-dom";
import ReactPlayer from 'react-player';
import cl from '../styles/AnimeTitleWatch.module.css'
import { useEffect, useState } from "react";
import { fetchTitle } from '../API/animeApi' 

const AnimeTitleWatch = () => {
  const [anime, setAnime] = useState()
  const [selectedEpisode, setSelectedEpisode] = useState(1)
  const animeEpisodes = []
  const { id } = useParams()

    useEffect(() => {
        const loadAnimeEpisod = async () => {
          if (!id) {
            return;
          }

          try {
            const data = await fetchTitle(id);
            setAnime(data);
          } catch (error) {
            console.log('anime episod error: ' + error.message)
          }
        };
        loadAnimeEpisod();
      }, [id]);

    if(anime) {
      anime.episodes.map(episode => animeEpisodes.push(episode))
    }

  return (
    <div className={cl.watch__anime__content}>
      {anime && 
        <>
          <div className={cl.watch__anime__name}>
            <Link to={`/anime/${anime.id}`}><h2>{anime.name.main || anime.names.en}</h2></Link>
          </div>

            <ReactPlayer 
              className={cl.anime__player}
              src={anime.episodes[selectedEpisode - 1].hls_1080 || anime.episodes[selectedEpisode - 1].hls_720} 
              width="100%"
              height="100%"
              controls={true}
            >
            </ReactPlayer>
            <div className={cl.title__episodes}>
              {animeEpisodes.map(episode => 
                <div onClick={() => setSelectedEpisode(episode.ordinal)} key={episode?.id} className={episode.ordinal === selectedEpisode ? cl.title__episode : cl.title__episode__selected}>{episode.ordinal}</div>
            )}
            </div>
        </>
      }
    </div>
  );
}

export default AnimeTitleWatch;

