import React from 'react'
import classes from './SummaryHeader.module.css'
import NavBar from '../navbar/NavBar';

const ShopHeader = () => {
  
  return (
    <div className={classes.headerContainer}>
        <h1>HeavenOfTea - Sip, Savour, Serenity</h1>
        <hr className={classes.headerRuler}/>
      <NavBar />
    </div>
  )
}

export default ShopHeader
