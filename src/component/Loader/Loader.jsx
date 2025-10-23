import React from 'react'
import cl from './Loader.module.css'

const Loader = () => {
  return (
    <div className={cl.my__loader}>
        <div className={cl.my__loader__stick}></div>
    </div>
  )
}

export default Loader
