import React from 'react'
import { useAnimeInfo } from "../../../context/AnimeInfoContext";
import CatalogSortPanel from '../CatalogSortPanel/CatalogSortPanel';

const CatalogHeader = () => {
    const { setSelectedSearch, selectedSearch } = useAnimeInfo()

    return (
        <div className="catalog__header">
            <h1 style={{position: 'absolute', top: '-30px', fontSize: '20px'}}>Каталог</h1>
            <CatalogSortPanel />
            <i style={{position: 'absolute', marginTop: '18px', marginLeft: '10px', fontSize: '13px', color: '#707070ff'}} class="fa-solid fa-magnifying-glass"></i>
            <input onChange={(e) => setSelectedSearch(e.target.value)} 
                value={selectedSearch} 
                type="text" 
                className="catalog__search__title__input" 
                placeholder="Поиск по названию" /
            >
        </div>
    )
}

export default CatalogHeader;
