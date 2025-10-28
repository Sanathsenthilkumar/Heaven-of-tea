import React from 'react'
import styles from '../../global.module.css'
import classes from './Health_guide.module.css'
import { FaHeartbeat, FaCoffee, FaLeaf, FaSmile, FaFireAlt } from 'react-icons/fa'
const Health_guide = () => {
  return (
    <section>
      <div className={`${classes.healthGuide} ${styles.vhContainer}`}>
        <div className={`${classes.healthContainer} ${styles.borderRadius}`}>
          <div className={classes.healthHeader}>
            <p>TEN BENEFITS OF DRINKING TEA</p>
            <hr className={classes.headerRuler} />
          </div>

          <div className={classes.healthContent}>
            <div className={classes.step}>
              <FaHeartbeat size={28} color="#e74c3c"/>
              <p>
                Tea contains antioxidants that protect against pollution and aging.
              </p>
            </div>

            <div className={classes.step}>
              <FaCoffee size={28} color="#6f4e37"/>
              <p>Tea contains less caffeine than coffee.</p>
            </div>

            <div className={classes.step}>
              <FaLeaf size={28} color="#2ecc71"/>
              <p>
                Herbal teas are caffeine-free; traditional teas have less than 50% caffeine,
                so they won't over-stimulate your nervous system.
              </p>
            </div>

            <div className={classes.step}>
              <FaSmile size={28} color="#f1c40f"/>
              <p>Tea may help keep your smile bright.</p>
            </div>

            <div className={classes.step}>
              <FaFireAlt size={28} color="#e67e22"/>
              <p>Pure tea is calorie-free.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Health_guide
