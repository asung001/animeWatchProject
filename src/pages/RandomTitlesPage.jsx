import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { fetchTitle } from '../API/animeApi' 
import { fetchRandomTitle } from '../API/animeApi' 

const RandomTitlesPage = () => {
    const [anime, setAnime] = useState(null)
    const [id, setId] = useState()
    const navigate = useNavigate()

    useEffect(() => {
    const loadRandAnime = async () => {
        try {
        const data = await fetchRandomTitle();
        setId(data[0].id);
        if(data[0]?.id) {
            navigate(`/anime/${data[0].id}`);
        }
        } catch (error) {
        console.log('anime rand error: ' + error.message)
        }
    };
    loadRandAnime();
    }, []);

    useEffect(() => {
        const loadAnime = async () => {
          if (!id) {
            return;
          }
          try {
            const data = await fetchTitle(id);
            setAnime(data);
          } catch (error) {
            console.log('anime card error: ' + error.message)
          }
        };
        loadAnime();
      }, [id]);

      console.log(anime)

    return (
        <div>
            {anime &&
            <div style={{display: 'flex'}}>
                <img 
                className="anime__selected__title__poster" 
                src={`https://anilibria.top${anime.poster.optimized.src}`} 
                alt={anime.names?.ru || 'Постер'} 
                />
                <p className="anime__description">{anime.description}</p>
                <div className='anime__title__genres'>
                  {anime.genres.map((genre, index) => (index === anime.genres.length - 1 ? genre.name : genre.name + ', '))}<br/><br/>
                  {'Эпизоды: ' + anime.episodes.length + '/' + anime.episodes_total}<br/><br/>
                  {'Тип: ' + (anime.type.value === 'TV' ? anime.type.value + ' Сериал' : anime.type.value)}<br/><br/>
                  {'Статус: ' + (anime.is_ongoing ? 'Онгоинг' : 'Завершен')}<br/><br/>
                  {'Дата выхода: ' + anime.season.description + " " + anime.year + ' г.' }<br/><br/>
                  {'Возрастное ограничение: ' + anime.age_rating.label}
                </div>
                <Link to={`/anime/watch/${anime.id}`}>
                    <button className='watch__btn'>watch</button>
                </Link>
            </div>
            }
        </div>
    )
}

export default RandomTitlesPage;

