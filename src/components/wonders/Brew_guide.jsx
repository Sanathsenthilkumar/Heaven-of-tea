import React from 'react'
import styles from '../../global.module.css'
import classes from './Brew_guide.module.css'
import { FaTint, FaThermometerHalf, FaLeaf, FaMugHot, FaClock, FaCube } from 'react-icons/fa'

const Brew_Guide = () => {
  return (
    <section>
      <div className={`${classes.brewGuide} ${styles.vhContainer}`}>
        <div className={`${classes.brewContainer} ${styles.borderRadius}`}>

          <div className={classes.brewHeader}>
            <p>BREW GUIDE:</p>
            <hr className={classes.headerRuler} />
            <p>HOW TO MAKE A PERFECT CUP OF TEA</p>
          </div>

          <div className={classes.brewContent}>
            <div className={classes.step}>
              <FaTint size={28} color="#3498db"/>
              <p>Take some water, RO water or running steam water — anything will do.</p>
            </div>
            <div className={classes.step}>
              <FaThermometerHalf size={28} color="#e67e22"/>
              <p>Get the water temperature right.</p>
            </div>
            <div className={classes.step}>
              <FaLeaf size={28} color="#2ecc71"/>
              <p>Use 1.5 tsp or 2.5g of tea leaves for ~180ml water.</p>
            </div>
            <div className={classes.step}>
              <FaMugHot size={28} color="#8e44ad"/>
              <p>Use teaware like a cup and saucer to enjoy your tea.</p>
            </div>
            <div className={classes.step}>
              <FaClock size={28} color="#f1c40f"/>
              <p>Infuse for 3–5 mins — not more or less.</p>
            </div>
            <div className={classes.step}>
              <FaCube size={28} color="#d35400"/>
              <p>Add sugar if needed.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Brew_Guide
