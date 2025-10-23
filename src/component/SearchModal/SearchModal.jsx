import React, { useEffect, useRef, useState } from 'react'
import cl from './SearchModal.module.css'
import SearchModalTitle from './SearchModalTitle'
import { useSeachedAnime } from '../../context/SeachedAnimeContext'

const SearchModal = ({ setHiddenSearchStatus, hiddenSearchStatus }) => {
    const { searchTitles, setSearchTitles, fetchSearchTitles, inputText, setInputText } = useSeachedAnime()

    const inputChange = (event) => {
      setInputText(event.target.value)
    }

    useEffect(() => {
      if(inputText.length > 1) {
        fetchSearchTitles()
      } 
      if(inputText.length <= 1) {
        setSearchTitles([])
      }
    }, [inputText])

    useEffect(() => {
      const handleEscape = (event) => {
        if (event.key === 'Escape') {
          setHiddenSearchStatus(false);
        }
      };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
      }, [setHiddenSearchStatus]);

    return (
        <div data-id='modalSearch' className={hiddenSearchStatus ? cl.search__modal__window : cl.search__modal__window__hidden}>
          <div className={cl.fhfghf}></div>
            <input 
              value={inputText} 
              onChange={inputChange} 
              placeholder='Поиск тайтлов' type="text" 
              className={cl.search__modal__window__input}
              data-id='modalSearch'
            />
            <div data-id='modalSearch' className={cl.search__modal__window__stick}></div>
            <div data-id='modalSearch' className={cl.search__modal__window__titles}>
              {inputText.length > 1 && !searchTitles.length ? <h1 data-id='modalSearch' style={{textAlign: 'center'}}>Ничего не найдено :(</h1> : 
              inputText.length > 0 && searchTitles.length ?
              searchTitles.map(title =>
                <SearchModalTitle 
                  key={title.id}
                  title={title}
                  setHiddenSearchStatus={setHiddenSearchStatus}
                  setInputText={setInputText}
                />
              )
              :
              inputText.length === 0 &&
              <h1 data-id='modalSearch' style={{textAlign: 'center', color: '#ffffffff'}}>Введите название тайтла</h1>
              }

            </div>
       </div>     
    )
}

export default SearchModal
