import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom';
import { fetchAnimes, fetchTitle } from '../API/animeApi' 
import AnimeCardPageInfoBlock from '../component/AnimeCardPageInfoBlock/AnimeCardPageInfoBlock';
import cl from '../styles/AnimeCard.module.css'

const AnimeCardPage = () => {
    const [anime, setAnime] = useState(null)
    const [animeMaybe, setAnimeMaybe] = useState(null)
    const { id } = useParams();
    const limit = 25
    let selectedGenres = anime && anime.genres.map(genre => genre.id).join(',');
    const [infoIsvisible, setinfoIsVisible] = useState(null)
    const [fullPosterVisible, setFullPosterVisible] = useState(false)
    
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

    useEffect(() => {
      const loadAnimes = async () => {
        try {
          if(animeMaybe && !animeMaybe.length) {
            const qwe = selectedGenres && selectedGenres.split(',').splice(1, 3)
            const data = await fetchAnimes(limit, qwe);
            setAnimeMaybe(data.filter(title => title.id !== anime.id));
          } else {
            const data = await fetchAnimes(limit, selectedGenres);
            setAnimeMaybe(data.filter(title => title.id !== anime.id));
          }
        } catch (error) {
          console.error("Error loading animes:", error);
        }
      };
      loadAnimes();
    }, [selectedGenres, anime]);
    
    function transformAlias(str) {
      return str
        .split('-')
        .map(word => {
          if (word.startsWith('n') && word.length === 2) {
            return word;
          }
          return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join(' ');
    }

    document.addEventListener('click', (e) => {
      if(e.target.dataset.index !== 'poster') {
        setFullPosterVisible(false)
      }
    })

    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape' && fullPosterVisible) {
        setFullPosterVisible(false)
      }
    })

    return (
      <div>
          {anime &&
            <div className={cl.anime__card__content}>
              <img 
                className={cl.anime__selected__title__poster} 
                src={`https://anilibria.top${anime.poster.optimized.src}`} 
                onClick={() => setFullPosterVisible(true)}
                data-index='poster'
              />
              <div className={cl.anime__card__side__info}>
                <div className={cl.anime__card__name}><h1 className={cl.pizda__name}>{anime.name.main}</h1>
                    <p className={cl.anime__card__name__org}>{transformAlias(anime.alias)}</p>
                    <div className={cl.anime__card__side__info__info}>
                        <AnimeCardPageInfoBlock info={anime.age_rating.label} />
                        {anime.genres.map((genre, index) => <AnimeCardPageInfoBlock key={genre.id} info={genre.name} />)}
                        <AnimeCardPageInfoBlock info={anime.is_blocked_by_geo ? 'Заблокирован в РФ' : 'Не заблокирован в РФ' } />
                    </div>
                    <p className={cl.anime__description}>{anime.description}</p>
                    <div style={{width: '100%', height: '1px', background: '#3d3d3d', marginTop: '10px'}}></div>
                    <ul className={cl.anime__card__side__info__info__info}>
                      <li className={cl.anime__card__side__info__info__info__text__grey}>Дата выхода: <p className={cl.anime__card__side__info__info__info__text}>{anime.season.description + ' '} {anime.year} г.</p></li>
                      <li className={cl.anime__card__side__info__info__info__text__grey}>Статус: <p className={cl.anime__card__side__info__info__info__text}>{anime.is_ongoing ? ' Онгоинг' : 'Завершён'}</p></li>
                      <li className={cl.anime__card__side__info__info__info__text__grey}>Последний эпизод: <p className={cl.anime__card__side__info__info__info__text}>{anime.episodes.length}</p></li>
                      <li className={cl.anime__card__side__info__info__info__text__grey}>Всего эпизодов: <p className={cl.anime__card__side__info__info__info__text}>{anime.episodes_total || 'Неизвестно'}</p></li>
                      <Link to={`/anime/watch/${anime.id}`}>
                          <button className={cl.watch__btn}>Смотреть</button>
                      </Link>
                    </ul>
                </div>              
              </div>
              
              <div className={cl.anime__card__side__titles}>
                <h1 style={{position: 'absolute', top: '22px'}}>Похожее по жанрам</h1>
                
                  {animeMaybe && animeMaybe.map(title => 
                    <Link key={title.id} to={`/anime/${title.id}`}>
                      <div onMouseLeave={() => setinfoIsVisible(null)} onMouseEnter={() => setinfoIsVisible(title.id)} className={cl.anime__card__side__title}>
                        <img className={title.id !== infoIsvisible ? cl.anime__card__side__title__poster : cl.anime__card__side__title__poster__hidden} src={`https://anilibria.top${title.poster.optimized.src}`} />
                        <div className={title.id === infoIsvisible ? cl.anime__card__side__title__info : cl.anime__card__side__title__info__qwe}>
                          <h1>{title.year}</h1>
                          <h1 className={cl.pizda}>{title.name.main}</h1>
                          <div className={cl.anime__card__side__title__info__bottom}>
                            <h1>{title.age_rating.label}</h1>
                            <h1>{title.type.value}</h1>
                          </div>
                        </div>
                      </div>
                    </Link>
                  )}
              </div>
              {fullPosterVisible && <div className={cl.hide__background}></div>}
                  {fullPosterVisible && 
                  <img 
                    className={cl.anime__selected__title__poster__full} 
                    src={`https://anilibria.top${anime.poster.optimized.src}`} 
                  />}
            </div>
          }
      </div>
    )
}

export default AnimeCardPage;



