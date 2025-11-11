// import Image from 'next/image'
// import React from 'react'
// import pic1 from '../images/pic1.png'
// import { inter } from '../layout'
// export default function Core_card({image,heading,paragraph}) {
//   return (
//     <>
//     <div className='w-[312px] h-[252px] bg-white shadow p-[32px]'>
// <Image src={image} alt={'pic1'} className='w-[48px] h-[48px]'/>
// <p className={`mt-[48px] text-black ${inter.className} font-semibold text-[20px]`}>{heading}</p>
// <p className={`mt-[16px] w-[248px] h-[48px] text-[#4A5565] ${inter.className}`}>{paragraph}</p>
//     </div>
//     </>
//   )
// }
import Image from "next/image";
import React from "react";
import { inter } from "../layout";

export default function Core_card({ image, heading, paragraph }) {
  return (
    <div className="bg-white shadow p-6 rounded-lg w-full max-w-sm md:max-w-full  flex flex-col">
      <Image
        src={image}
        alt={heading}
        className="w-12 h-12"
      />

      <p
        className={`mt-8 text-black ${inter.className} font-semibold text-lg md:text-xl`}
      >
        {heading}
      </p>

      <p
        className={`mt-4 text-[#4A5565] ${inter.className} text-sm md:text-base leading-relaxed`}
      >
        {paragraph}
      </p>
    </div>
  );
}