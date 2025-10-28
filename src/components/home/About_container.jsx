import React from 'react'
import classes from './About_container.module.css'
import styles from  '../../global.module.css'

const About_container = () => {
  return (
    <section>
      <div className={`${classes.secondView} ${styles.vhContainer}`}>
        <div className={classes.secondText}>
          <hr className={classes.headerRuler}/>
            <h1>"Tea is the magic key to the vault where my brain is kept"</h1>
          <hr className={classes.headerRuler}/>
        </div>
        <div className={classes.aboutContainer}>
          <h1>About me</h1>
          <hr className={classes.headerRuler}/>
          <h2>"I'm a passionate tea enthusiast and dedicated student, blending the art of sipping tea with the pursuit of knowledge. 
            My website is a cozy corner where I share the wonders of tea, its rich history, and how it fuels my study sessions. Join 
            me on this aromatic journey through the world of tea and academia!"</h2>
        </div>
      </div>
    </section>
  )
}

export default About_container
