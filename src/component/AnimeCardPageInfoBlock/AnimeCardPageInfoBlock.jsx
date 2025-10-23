import React from 'react'
import cl from './AnimeCardPageInfoBlock.module.css'

const AnimeCardPageInfoBlock = ({ info }) => {
  return (
    <div className={info === '0+' || info === '6+' || info === '12+' || info === '16+' || info === '18+' ? cl.anime__card__info__info__block__btn__age : cl.anime__card__info__info__block__btn}>
      {info}
    </div>
  )
}

export default AnimeCardPageInfoBlock
