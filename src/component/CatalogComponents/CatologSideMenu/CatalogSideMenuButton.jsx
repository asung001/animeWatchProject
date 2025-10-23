import React from "react";
import { useAnimeInfo } from "../../../context/AnimeInfoContext";
import cl from "./CatalogSideMenu.module.css";

const CatalogSideMenuButton = ({ info, toggle }) => {
  return (
    <div
      onClick={toggle}
      className={cl.side__menu__btn__block}
    >
      {!info.selected ? 
      <>
        <div className={info.selected ? cl.side__menu__btn__selected : cl.side__menu__btn}></div>
        <p className={cl.side__menu__btn__text}>
          {
            info.name || info.label || info.value === 'TV' ? info.name || info.label || info.value + ' Сериал' : 
            info.name || info.label || info.value === 'MOVIE' ? 'Фильм' : 
            info.name || info.label || info.value === 'DORAMA' ? 'Дорама' :
            info.name || info.label || info.value === 'SPECIAL' ? 'Спешл' :
            info.name || info.label || info.value === 'winter' ? 'Зима' :
            info.name || info.label || info.value === 'spring' ? 'Весна' :
            info.name || info.label || info.value === 'summer' ? 'Лето' :
            info.name || info.label || info.value === 'autumn' ? 'Осень' :
            info.name || info.label || info.value === 'IS_ONGOING' ? 'Онгоинг' :
            info.name || info.label || info.value === 'IS_NOT_ONGOING' ? 'Завершён' :
            info.name || info.label || info.value
          } 
        </p>
      </>
      :
      <>
        <div className={info.selected ? cl.side__menu__btn__selected : cl.side__menu__btn}>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}><i style={{fontSize: '12px', marginTop: '2px'}} class="fa-solid fa-check"></i></div>
        </div>
        <p className={cl.side__menu__btn__text}>
          {
            info.name || info.label || info.value === 'TV' ? info.name || info.label || info.value + ' Сериал' : 
            info.name || info.label || info.value === 'MOVIE' ? 'Фильм' : 
            info.name || info.label || info.value === 'DORAMA' ? 'Дорама' :
            info.name || info.label || info.value === 'SPECIAL' ? 'Спешл' :
            info.name || info.label || info.value === 'winter' ? 'Зима' :
            info.name || info.label || info.value === 'spring' ? 'Весна' :
            info.name || info.label || info.value === 'summer' ? 'Лето' :
            info.name || info.label || info.value === 'autumn' ? 'Осень' :
            info.name || info.label || info.value === 'IS_ONGOING' ? 'Онгоинг' :
            info.name || info.label || info.value === 'IS_NOT_ONGOING' ? 'Завершён' :
            info.name || info.label || info.value
          }
        </p>
      </>
      }
    </div> 
  );
};

export default CatalogSideMenuButton;