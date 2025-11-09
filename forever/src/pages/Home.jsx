import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import ExchangePolicy from '../components/ExchangePolicy'
import Offers from '../components/Offers'
import Footer from '../components/Footer'

const Home = () => {
  return (
<>
<Hero/>
<LatestCollection/>
<BestSeller/>
<ExchangePolicy/>
<Offers/>
</>
  )
}

export default Home