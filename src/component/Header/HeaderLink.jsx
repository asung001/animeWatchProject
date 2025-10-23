import React from 'react'
import { Link } from 'react-router-dom';
import cl from './Header.module.css'

const HeaderLink = ({ link }) => {
  return (
    <Link className={cl.header__link} to={link.path}>{link.text}</Link>
  )               
}

export default HeaderLink
