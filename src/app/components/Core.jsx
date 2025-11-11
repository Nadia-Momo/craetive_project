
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
      <div className="py-20 px-4 md:px-10 lg:px-20 xl:px-32 2xl:px-60">

        {/* Heading */}
        <div className="text-center">
          <h1
            className={`${inter.className} font-bold text-3xl md:text-4xl lg:text-5xl text-black mb-4`}
          >
            Our Core Values
          </h1>

          <p
            className={`${inter.className} text-base md:text-lg text-[#4A5565] mb-14`}
          >
            The principles that guide everything we do
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <Core_card
            image={pic1}
            heading="Sustainability"
            paragraph="Eco-friendly practices for a better tomorrow"
          />
          <Core_card
            image={pic2}
            heading="Timely Delivery"
            paragraph="Meeting deadlines without compromise"
          />
          <Core_card
            image={pic3}
            heading="Quality Assurance"
            paragraph="Excellence in every detail"
          />
          <Core_card
            image={pic4}
            heading="Expert Team"
            paragraph="Skilled professionals at your service"
          />
        </div>

        {/* Button */}
        <div className="flex justify-center mt-14">
          <button className="flex items-center gap-2 px-6 py-3 border border-[#D1D5DC] rounded-full w-fit">
            <span className={`${inter.className}`}>Explore More</span>
            <FaArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
