import React from 'react'
import WondersHeader from '../components/wonders/WondersHeader'
import Brew_guide from '../components/wonders/Brew_guide'
import Health_guide from '../components/wonders/Health_guide'
import Wonders_footer from '../components/wonders/Wonders_footer'
const Wonders = () => {
  return (
    <>
    <section><WondersHeader/></section>
    <section><Brew_guide/></section>
    <section><Health_guide/></section>
    <section><Wonders_footer/></section>
    </>
  )
}

export default Wonders
