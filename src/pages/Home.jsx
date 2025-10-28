import React from 'react'
import About_container from '../components/home/About_container'
import Footer_container from '../components/home/Footer_container'
import Opening_container from '../components/home/Opening_container'
import Navigation_container from '../components/home/Navigation_container'

const Home = () => {
  return (
    <>
        <Opening_container/>
        <About_container/>
        <Navigation_container/>
        <Footer_container/>
    </>
  )
}

export default Home
