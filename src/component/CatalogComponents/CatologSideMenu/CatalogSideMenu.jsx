import React, { useState } from 'react'
import CatalogSideMenuButton from './CatalogSideMenuButton'
import { useAnimeInfo } from '../../../context/AnimeInfoContext'
import cl from './CatalogSideMenu.module.css'

const CatalogSideMenu = ({ selectedGenres }) => {
    const { genresList, 
        agesRating, 
        types, 
        seasons, 
        publishStatuses, 
        setGenresList, 
        setAgesRating, 
        setTypes, 
        setSeasons,
        setPublishStatuses,
        minYear,
        maxYear,
        setMinYear, 
        setMaxYear,
        toggleOption } = useAnimeInfo()

    const [genresVisible, setGenresVisible] = useState(false)

    return (
        <div className={cl.catalog__side__menu}>
            <div onClick={() => setGenresVisible(!genresVisible)} className={cl.view__genres__btn}>
                Жанры 
                <p className={cl.selecred__genres__amount}>{selectedGenres.length ? 'Выбрано: ' + selectedGenres.split(',').length : 'Любые'}</p>
            </div>
                <div className={genresVisible ? cl.select__genres__block : cl.select__genres__block_two}>
                    {genresList.map(genre => 
                        <CatalogSideMenuButton 
                            key={genre.id}
                            info={genre}
                            toggle={() => toggleOption(genre.name, setGenresList)}
                        />
                    )}
                </div>      

            <div className={cl.catalog__side__menu__inputs__block}>
                <h1 style={{marginLeft : '-1px', color: '#ffffffb9', position: 'absolute', marginTop: '-57px'}}>Дата релиза</h1>
                <input onChange={e => setMinYear(e.target.value)} value={minYear || ''} className={cl.catalog__side__menu__input} type='text' placeholder='От'/>
                    <div style={{width: '20px', height: '1px', background: '#83858a63'}}></div>
                <input onChange={e => setMaxYear(e.target.value)} value={maxYear || ''} className={cl.catalog__side__menu__input} type='text' placeholder='До'/>
            </div>

            <div className={cl.select__types__block}>
                <h1 style={{marginLeft: '5px', color: '#ffffffb9'}}>Возрастной рейтинг</h1>
                {agesRating.map(age => 
                    <CatalogSideMenuButton 
                        key={age.value}
                        info={age}
                        toggle={() => toggleOption(age.label, setAgesRating)}
                    />
                )}
            </div>

            <div className={cl.select__types__block}>
                <h1 style={{marginLeft: '5px'}}>Тип тайтла</h1>
                {types.map(type => 
                    <CatalogSideMenuButton 
                        key={type.value}
                        info={type}
                        toggle={() => toggleOption(type.value, setTypes)}
                    />
                )}
            </div>  

            <div className={cl.select__types__block}>
                <h1 style={{marginLeft: '5px'}}>Сезон релиза</h1>
                {seasons.map(season => 
                    <CatalogSideMenuButton 
                        key={season.value}
                        info={season}
                        toggle={() => toggleOption(season.value, setSeasons)}
                    />
                )}
            </div>  

            <div className={cl.select__types__block}>
                <h1 style={{marginLeft: '5px'}}>Статус тайтла</h1>
                {publishStatuses.map(publishStatus => 
                    <CatalogSideMenuButton 
                        key={publishStatus.value}
                        info={publishStatus}
                        toggle={() => toggleOption(publishStatus.value, setPublishStatuses)}
                    />
                )}
            </div>  

            <button className={cl.remove__filters__btn}>Сбросить</button>
        </div>  
    )
}

export default CatalogSideMenu;
