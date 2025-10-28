import React from 'react'
import classes from './WondersHeader.module.css'
import NavBar from '../navbar/NavBar'
const wondersHeader = () => {
  return (
    <div className={classes.headerContainer}>
      <h1>HeavenOfTea - Sip, Savour, Serenity</h1>
      <hr />
      <NavBar/>
    </div>
  )
}

export default wondersHeader
