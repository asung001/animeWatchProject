import React from 'react'
import cl from './SortOption.module.css'

const SortOption = ({ sort, toggleSortOption }) => {

    return (
        <div onClick={() => toggleSortOption(sort)} className={cl.sort__option__btn}>
            {sort.label}
        </div>
    )
}

export default SortOption
