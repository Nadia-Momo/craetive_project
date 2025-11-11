// import React from 'react'
// import { inter } from '../layout'
// import Core_card from './Core_card'
// import { FaArrowRight } from "react-icons/fa";
// import pic1 from '../images/pic1.png';
// import pic2 from '../images/pic2.png';
// import pic3 from '../images/pic3.png';
// import pic4 from '../images/pic4.png'
// export default function Core() {
//   return (
//     <>
// <section className="Core bg-[#F9FAFB]">
//     <div className="py-[100px] px-[299px]">
//         <div className="heading text-center">
//         <h1 className={`${inter.className} font-bold text-[48px] text-black mb-[12px]`}>Our Core Values</h1>
//         <p className={`${inter.className} font-normal text-[18px] text-[#4A5565] mb-[80px]`}>The principles that guide everything we do</p>
//     </div>
//     <div className="core_flex flex gap-[24px]">
//         <Core_card image={pic1} heading={'Sustainability'} paragraph={'Eco-friendly practices for a better tomorrow'}/>
//          <Core_card image={pic2} heading={'Timely Delivery'} paragraph={'Meeting deadlines without compromise'}/>
//           <Core_card image={pic3} heading={'Quality Assurance'} paragraph={'Excellence in every detail'}/>
//             <Core_card image={pic4} heading={'Expert Team'} paragraph={'Skilled professionals at your service'}/>
//     </div>
//     <div className='px-[583px]'>
//         <div className='px-[26px] py-[14px] border border-[#D1D5DC] rounded-[40px] text-black mt-[48px] flex items-center w-[180px] h-[48px] gap-[8px] mb-[100px]'>
//                <button className={` ${inter.className} `}>Explore More </button>
//      <FaArrowRight className='w-[16px] h-[16px]'/> 
//         </div>
       
//     </div>
   
    
// </div>
    
// </section>

//     </>
//   )
// }
import React from "react";
import { inter } from "../layout";
import Core_card from "./Core_card";
import { FaArrowRight } from "react-icons/fa";
import pic1 from "../images/pic1.png";
import pic2 from "../images/pic2.png";
import pic3 from "../images/pic3.png";
import pic4 from "../images/pic4.png";

export default function Core() {
  return (
    <section className="bg-[#F9FAFB] w-full">
      <div className="py-16 px-4 md:px-12 lg:px-32 xl:px-60 2xl:px-72">
        {/* Heading */}
        <div className="text-center">
          <h1
            className={`${inter.className} font-bold text-3xl md:text-4xl lg:text-5xl text-black mb-3`}
          >
            Our Core Values
          </h1>
          <p
            className={`${inter.className} font-normal text-base md:text-lg text-[#4A5565] mb-12 md:mb-20`}
          >
            The principles that guide everything we do
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <Core_card
            image={pic1}
            heading={"Sustainability"}
            paragraph={"Eco-friendly practices for a better tomorrow"}
          />
          <Core_card
            image={pic2}
            heading={"Timely Delivery"}
            paragraph={"Meeting deadlines without compromise"}
          />
          <Core_card
            image={pic3}
            heading={"Quality Assurance"}
            paragraph={"Excellence in every detail"}
          />
          <Core_card
            image={pic4}
            heading={"Expert Team"}
            paragraph={"Skilled professionals at your service"}
          />
        </div>

        {/* Button */}
        <div className="flex justify-center mt-12 mb-20">
          <div className="px-6 py-3 border border-[#D1D5DC] rounded-full text-black flex items-center w-[180px] h-[48px] gap-2">
            <button className={`${inter.className}`}>Explore More</button>
            <FaArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
