// import React from 'react'
// import homepage from '../images/HomePage.png'
// import pic5 from '../images/pic5.png'
// import { inter } from '../layout'
// import Image from 'next/image'
// export default function Build_card({img1,img2,paragraph1,paragraph2}) {
//   return (
//     <>
// <div className='w-[312px] h-[396px] relative'>
//   <Image src={img1} alt={'homepage'} className='w-[314px] h-[224px] '/>
//   <Image src={img2} alt={'pic5'} className='absolute top-[156px] bottom-[24px] left-[24px]'/>
//   <p className={`font-semibold text-[20px] ${inter.className} mt-[32px]`}>{paragraph1}</p>
//   <p className={`${inter.className} w-[314px] h-[72px] text-[#4A5565] mt-[16px] font-normal text-[16px]`}>{paragraph2}</p>
// </div>
//     </>
//   )
// }
import React from "react";
import Image from "next/image";
import { inter } from "../layout";

export default function Build_card({ img1, img2, paragraph1, paragraph2 }) {
  return (
    <div className="relative bg-white w-full max-w-sm md:max-w-full flex flex-col">
      {/* Top Image */}
      <Image
        src={img1}
        alt="main image"
        className="w-full h-48 md:h-56 lg:h-60 object-cover rounded-lg"
      />

      {/* Small Overlay Icon */}
      <Image
        src={img2}
        alt="icon"
        className="absolute top-32 md:top-36 left-6 w-12 h-12 md:w-14 md:h-14"
      />

      {/* Text Content */}
      <p
        className={`font-semibold text-lg md:text-xl ${inter.className} mt-12 md:mt-16`}
      >
        {paragraph1}
      </p>

      <p
        className={`${inter.className} text-[#4A5565] text-sm md:text-base leading-relaxed mt-3`}
      >
        {paragraph2}
      </p>
    </div>
  );
}