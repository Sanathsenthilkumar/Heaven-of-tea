import React from 'react'
import classes from './Survey_header.module.css'
import NavBar from '../navbar/NavBar'
const Survey_header = () => {
  return (
    <>
    <section>
        <div className={classes.headerContainer}>
            <div className={classes.headerContent}>
                <h1>Your Taste, Our Blend - Help us Perfect HeavenOfTea</h1>
                <hr className={classes.headerRuler}/>
            </div>
            <NavBar/>
        </div>
    </section>
    </>
  )
}

export default Survey_header
