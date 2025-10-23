import React, { useState } from 'react'
import { useAnimeInfo } from "../../../context/AnimeInfoContext";
import SortOption from "./SortOption/SortOption";

const CatalogSortPanel = () => {
    const { sorting, toggleSortOption, selectedSort } = useAnimeInfo()
    const [sortWindowIsVisible, setSortWindowIsVisible] = useState(false)

    document.addEventListener('click', (event) => {
        if(event.target.dataset.id !== 'sort') {
        setSortWindowIsVisible(false)
        } 
    });

  return (
    <div>
        <div data-id='sort' onClick={() => setSortWindowIsVisible(!sortWindowIsVisible)} className="catalog__sort__btn">
            <i style={{marginRight: '7px'}} class="fa-solid fa-arrow-down-wide-short"></i>
            {selectedSort === 'FRESH_AT_DESC' ?
                'Обновлены недавно' :
            selectedSort === 'FRESH_AT_ASC' ? 
                'Обновлены давно' :
            selectedSort === 'YEAR_DESC' ? 
                'Самые новые' :
            selectedSort === 'YEAR_ASC' ? 
                'Самые старые' :
            selectedSort === 'RATING_DESC' ? 
                'Самый высокий рейтинг' : 'Самый низкий рейтинг'
            }
        </div>
        <div className={sortWindowIsVisible ? "catalog__sort__window" : "catalog__sort__window__hidden"}>
            {sorting && sorting.map(sort => 
                <SortOption 
                key={sort.value}
                sort={sort}
                toggleSortOption={toggleSortOption}
                />
            )}
        </div>
    </div>
  )
}

export default CatalogSortPanel
