import Image from 'next/image'
import React from 'react'
import { inter } from '../layout'

export default function Feature_card({ img, paragraph1, paragraph2 }) {
  return (
    <div className='relative w-full max-w-sm md:max-w-full'>
      {/* Image */}
      <Image
        src={img}
        alt='feature image'
        className='w-full h-60 sm:h-72 md:h-80 lg:h-96 object-cover rounded-lg'
      />

      {/* Text overlay */}
      <div className='absolute bottom-4 left-4'>
        <h1 className={`text-white ${inter.className} font-semibold text-lg sm:text-xl md:text-2xl`}>{paragraph1}</h1>
        <p className={`text-[#D1D5DC] ${inter.className} text-sm sm:text-base`}>{paragraph2}</p>
      </div>
    </div>
  )
}