import React from 'react'
import classes from './Footer_container.module.css'
import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'
const Footer_container = () => {
  return (
    <section>
      <div className={classes.footer}>
        <div className={classes.loginField}>
          <p>Already a user?</p>
          <Link to='/Login'><button>Sign In</button></Link>
          <p>Join us!</p>
          <Link to='/Role'><button>Sign Up</button></Link>
        </div>
        <div className={classes.homeCopyrights}><p>&copy; 2025 HeavenOfTea.</p></div>
        <div className={classes.mediaContainer}>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"><FaGithub size={40} color='black'/></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin size={40} color='black' /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram size={40} color='black' /></a>
        </div>
      </div>
    </section>
  )
}

export default Footer_container
