import React from 'react'
import Header from './component/Header'
import Footer from './component/Footer'
import Hero from './component/Section/hero-section'
import Aboutsection from './component/Section/Aboutsection'
import  {Cardsection} from './component/Section/Cardsection'
import Testimonialsection from './component/Section/Lastsection'

function page() {
  return (
    <div className='bg-black-600'>
      <Hero />
          <Cardsection/>
      <Aboutsection/>
      <Testimonialsection/>
      <section/>
    </div>
  )
}

export default page  
