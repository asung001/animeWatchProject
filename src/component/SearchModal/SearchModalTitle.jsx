import React from 'react'
import { Link } from 'react-router-dom'
import cl from './SearchModal.module.css'

const SearchModalTitle = ({ setInputText, title, setHiddenSearchStatus }) => {
  const reloadSearch = () => {
    // setInputText('')
    setHiddenSearchStatus(false)
  }

  return (
    <Link to={`/anime/${title.id}`}>
      <div onClick={reloadSearch} className={cl.search__title}>
            <img 
                className={cl.search__title__poster}
                src={`https://www.anilibria.tv${title.poster.optimized.src}`} 
                alt="Постер не найден" 
            />
            <div className={cl.search__title__info}>
                <p className={cl.search__title__status}>{title.status?.value === 'В работе' ? 'Онгоинг' : title.status?.string || 'Завершен'}</p>
                <p className={cl.search__title__name}>{title.name.main}</p>
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <p className={cl.search__title__type}>{title.type?.value === 'TV' ? title.type?.value + ' Сериал' : title.type?.value === 'MOVIE' ? 'Фильм' : title.type?.value}</p>
                    <p className={cl.search__title__year}>{title.year} г.</p>
                </div>
            </div>
      </div>
  </Link>
  )
}

export default SearchModalTitle
