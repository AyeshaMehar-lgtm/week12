// 'use client'
// import React, { useRef, useState } from 'react';
// // Import Swiper React components
// import { Swiper, SwiperSlide } from 'swiper/react';

// // Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/navigation';

// // import required modules
// import { Navigation } from 'swiper/modules';

// export default function MySlider() {
//   return (
//     <>
//       <Swiper navigation={true} modules={[Navigation]} className="mySwiper w-full min-h-screen bg-orange-300">
//         <SwiperSlide>

//         </SwiperSlide>
//         <SwiperSlide>Slide 2</SwiperSlide>
//         <SwiperSlide>Slide 3</SwiperSlide>
//         <SwiperSlide>Slide 4</SwiperSlide>
//         <SwiperSlide>Slide 5</SwiperSlide>
//         <SwiperSlide>Slide 6</SwiperSlide>
//         <SwiperSlide>Slide 7</SwiperSlide>
//         <SwiperSlide>Slide 8</SwiperSlide>
//         <SwiperSlide>Slide 9</SwiperSlide>
//       </Swiper>
//     </>
//   );
// }

"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay, EffectFade } from "swiper/modules";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function MySlider() {

  return (
    <div className="relative w-full min-h-screen">
      {/* Swiper Background Slides */}
      <Swiper
        navigation={true}
        modules={[Navigation, Autoplay, EffectFade]}
        autoplay={{ delay: 3000, disableOnInteraction: true }}
        effect="fade"
        className="w-full h-full"
      >
        <SwiperSlide className="bg-linear-to-r from-yellow-200 to-orange-300 flex justify-center items-center">
          <div className="flex flex-col justify-center items-center min-h-screen bg-linear-to-r from-yellow-200 to-orange-300">
            <h1 className="text-2xl font-bold mb-4">Explore Our Blogs</h1>
            <Link href={"/blogs"}>
              <Button>Explore</Button>
            </Link>
          </div>
        </SwiperSlide>

        <SwiperSlide className="bg-linear-to-r from-orange-200 to-yellow-400 flex justify-center items-center">
          <div className="flex flex-col justify-center items-center min-h-screen bg-linear-to-r from-yellow-200 to-orange-300">
            <h1 className="text-2xl font-bold mb-4">Discover Great Reads</h1>
            <Link href={"/blogs"}>
              <Button>Discover</Button>
            </Link>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
