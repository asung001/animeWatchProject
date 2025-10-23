import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import HeaderLink from './HeaderLink';
import SearchModal from '../SearchModal/SearchModal';
import cl from './Header.module.css'

const Header = () => {
    const links = [
        {path: '/titles/random', text: 'Рандомный тайтл'},
        {path: '/catalog', text: 'Каталог'},
    ]

    const [hiddenSearchStatus, setHiddenSearchStatus] = useState(false)

    const viewSearchModal = () => {
        setHiddenSearchStatus(!hiddenSearchStatus)
    }
    document.addEventListener('click', (event) => {
        if(event.target.dataset.id !== 'modalSearch') {
            setHiddenSearchStatus(false)
        }
    });

    return (
        <div className={cl.header}>
            <ul className={cl.link__list}>
                <Link to={'/home'}>
                    <h1 className={cl.header__logo}>AniVid</h1>
                </Link>
                <p data-id='modalSearch' onClick={viewSearchModal} className={cl.header__link}><i style={{marginRight: '7px'}} class="fa-solid fa-magnifying-glass"></i>Поиск</p>
                {links.map(link => 
                    <HeaderLink 
                        key={link.path}
                        link={link}
                    />
                )}
            </ul>
        {<SearchModal setHiddenSearchStatus={setHiddenSearchStatus} hiddenSearchStatus={hiddenSearchStatus} />}
        </div>
    )
}

export default Header
