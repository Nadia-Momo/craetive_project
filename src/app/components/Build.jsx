
import { inter } from "../layout";
import Build_card from "./Build_card";
import { FaArrowRight } from "react-icons/fa";

import homepage from "../images/HomePage.png";
import homepage2 from "../images/HomePage_ 2.png";
import homepage_3 from "../images/Homepage_3.png";
import homepage_4 from "../images/Homepage_4.png";

import pic5 from "../images/pic5.png";
import pic7 from "../images/pic7.png";
import pic8 from "../images/pic8.png";
import pic9 from "../images/pic9.png";

export default function Build() {
  return (
    <section className="w-full px-4 md:px-10 lg:px-20 xl:px-40 2xl:px-60">

      {/* Heading */}
      <div className="text-center mt-20">
        <h1 className={`${inter.className} font-bold text-3xl md:text-4xl lg:text-5xl`}>
          What We Build
        </h1>

        <p className={`text-[#4A5565] text-base md:text-lg font-normal ${inter.className} mt-4`}>
          Comprehensive construction solutions for every need
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8 mt-16">
        <Build_card
          img1={homepage}
          img2={pic5}
          paragraph1="Residential Construction"
          paragraph2="Modern homes designed with comfort, style, and sustainability in mind."
        />

        <Build_card
          img1={homepage2}
          img2={pic7}
          paragraph1="Commercial Projects"
          paragraph2="Business spaces that maximize efficiency and create lasting value."
        />

        <Build_card
          img1={homepage_3}
          img2={pic8}
          paragraph1="Industrial Facilities"
          paragraph2="Robust structures built to support demanding industrial operations."
        />

        <Build_card
          img1={homepage_4}
          img2={pic9}
          paragraph1="Renovation & Remodeling"
          paragraph2="Transforming existing spaces with innovative design solutions."
        />
      </div>

      {/* Button */}
      <div className="flex justify-center mt-14 mb-20">
        <button className="flex items-center gap-2 px-6 py-3 border border-[#D1D5DC] rounded-full text-black w-fit">
          <span className={inter.className}>Explore All Services</span>
          <FaArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
