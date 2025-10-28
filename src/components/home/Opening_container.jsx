import React from 'react'
import classes from './Opening_container.module.css'
import styles from '../../global.module.css'
import NavBar from '../navbar/NavBar'

const Opening_container = () => {

  return (
    <section >
        <div className={`${classes.firstView} ${styles.vhContainer}`}>
          <NavBar/>
          <div className={classes.firstText}>
            <hr className={classes.headerRuler}/>
            <h1>Its Heaven Of Tea</h1>
            <h2>Give life more flavours</h2>
            <hr className={classes.headerRuler}/>
          </div>
        </div>
    </section>
  )
}

export default Opening_container;
