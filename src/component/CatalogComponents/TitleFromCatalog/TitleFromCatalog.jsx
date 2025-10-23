import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import cl from './TitleFromCatalog.module.css'
import Loader from '../../Loader/Loader';

const TitleFromCatalog = ({ anime }) => {
    const [load, setLoad] = useState(true)

    const handleImageLoad = () => {
        setLoad(false);
    };

    return (
        <div className={cl.anime__title} key={anime.id}>
            {load && <div className={cl.loader__title__catalog}></div>}
            <Link className={load ? cl.dsfsdf : cl.test} to={`/anime/${anime.id}`}>
                <img
                    className={cl.anime__title__poster}
                    src={`https://anilibria.top${anime.poster.optimized.src}`}
                    onLoad={handleImageLoad}
                    loading="lazy"
                />
                <p className={cl.catalog__title__name}>{anime.name.main || 'Название не найдено'}</p>
                <p className={cl.catalog__title__type}>{anime.type.value === 'TV' ?  anime.type.value + ' Сериал' || 'Тип не найден' : anime.type.value === 'WEB' && 'ONA' || 'Тип не найден'}</p>
            </Link>
        </div>
    )
}

export default TitleFromCatalog
