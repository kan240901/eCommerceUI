import React from 'react'
import MainCarousel from '../../components/HomeCarousels/MainCarousel'
import { HomeSectionCarousel } from '../../components/HomeCarousels/HomeSection/HomeSectionCarousel'
import {MenKurta} from '../../data/MenFashion/MenKurta.js'

const HomePage = () => {
  return (
    <div>
      <MainCarousel/>
      <div>
        <HomeSectionCarousel title="Men's KURTAS" cardsData={MenKurta} />
        <HomeSectionCarousel title="Men's KURTAS" cardsData={MenKurta} />
        <HomeSectionCarousel title="Men's KURTAS" cardsData={MenKurta} />
        <HomeSectionCarousel title="Men's KURTAS" cardsData={MenKurta} />
      </div>
    </div>
  )
}

export default HomePage
