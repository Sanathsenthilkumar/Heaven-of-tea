import React from 'react'
import classes from './Navigation_container.module.css'
import styles from '../../global.module.css'
import { Link } from 'react-router-dom'
const Navigation_container = () => {
  return (
    <section>
      <div className={`${classes.thirdView} ${styles.vhContainer}`}>
        <div className={`${classes.mainNavContainer} ${styles.borderRadius}`}>

          <div className={`${classes.navHeaderContainer} ${styles.borderRadius}`}>
            <h1 className={`${classes.customBorder} ${styles.borderRadius}`}>What do the tea leaves say</h1>
          </div>

          <div className={classes.imageContainer}>
            <div className={`${classes.imgContent} ${styles.borderRadius} ${classes.firstImg}`}></div>
            <div className={`${classes.imgContent} ${styles.borderRadius} ${classes.secondImg}`}></div>
            <div className={`${classes.imgContent} ${styles.borderRadius} ${classes.thirdImg}`}></div>
          </div>

          <div className={classes.buttonContainer}>
            <Link to='/Wonders-of-tea'><button className={`${classes.navBtn} ${styles.borderRadius}`}>Wonders of tea</button></Link>
            <Link to='/Take-a-survey'><button className={`${classes.navBtn} ${styles.borderRadius}`}>Take a survey</button></Link>
            <Link to='/shop'><button className={`${classes.navBtn} ${styles.borderRadius}`}>Shop</button></Link>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Navigation_container
