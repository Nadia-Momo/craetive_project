import React from 'react'
import Feature_card from './Feature_card'
import { inter } from '../layout'
import frame from '../images/Frame 46.png'
import imwithf from '../images/ImageWithFallback.png'
import pic6 from '../images/pic6.png'

export default function Feature() {
  return (
    <section className='bg-[rgb(249,250,251)] py-16 md:py-24 w-full'>
      <div className='px-4 sm:px-8 lg:px-20 xl:px-32 2xl:px-48'>
        {/* Heading */}
        <div className='text-center'>
          <h1 className={`${inter.className} font-bold text-3xl md:text-4xl lg:text-5xl`}>Featured Projects</h1>
          <p className='font-normal text-base md:text-lg text-[#4A5565] mt-4 mb-12 md:mb-20'>The principles that guide everything we do</p>
        </div>

        {/* Cards */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
          <Feature_card img={frame} paragraph1={'Horizon Commercial Complex'} paragraph2={'Chattogram'} />
          <Feature_card img={imwithf} paragraph1={'Horizon Commercial Complex'} paragraph2={'Chattogram'} />
          <Feature_card img={pic6} paragraph1={'Horizon Commercial Complex'} paragraph2={'Chattogram'} />
        </div>
      </div>
    </section>
  )
}
