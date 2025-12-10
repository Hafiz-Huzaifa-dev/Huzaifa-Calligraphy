"use client";

import React from "react";
import Image from "next/image";

const Testimonials = [
  {
    name: "HOLDEN CAULFIELD",
    role: "Senior Product Designer",
    img: "https://i.pinimg.com/236x/9b/c2/29/9bc22903e51e83981f2380d3b9b86942.jpg",
    text: "Edison bulb retro cloud bread echo park, helvetica stumptown taiyaki taxidermy 90's cronut +1 kinfolk. Single-origin coffee ennui shaman taiyaki vape DIY tote bag drinking vinegar cronut adaptogen squid fanny pack vaporware.",
  },
  {
    name: "ALPER KAMU",
    role: "UI Developer",
    img: "https://img.freepik.com/premium-vector/huzaifa-name-calligraphy-logo-design-with-black-background_737818-101.jpg",
    text: "Edison bulb retro cloud bread echo park, helvetica stumptown taiyaki taxidermy 90's cronut +1 kinfolk. Single-origin coffee ennui shaman taiyaki vape DIY tote bag drinking vinegar cronut adaptogen squid fanny pack vaporware.",
  },
  {
    name: "HENRY LETHAM",
    role: "CTO",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKlMINxSp5OgLxYCQ7ucFbcnVxUDo37ZTIVg&s",
    text: "Edison bulb retro cloud bread echo park, helvetica stumptown taiyaki taxidermy 90's cronut +1 kinfolk. Single-origin coffee ennui shaman taiyaki vape DIY tote bag drinking vinegar cronut adaptogen squid fanny pack vaporware.",
  },
];

const Testimonialsection: React.FC = () => {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap -m-4">
          {Testimonials.map((item, index) => (
            <div key={index} className="lg:w-1/3 lg:mb-0 mb-6 p-4">
              <div className="h-full text-center">
                <Image
                  src={item.img}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="w-20 h-20 mb-8 object-cover object-center rounded-full inline-block border-2 border-gray-200 bg-gray-100"
                />
                <p className="leading-relaxed">{item.text}</p>
                <span className="inline-block h-1 w-10 rounded bg-indigo-500 mt-6 mb-4"></span>
                <h2 className="text-gray-900 font-medium title-font tracking-wider text-sm">
                  {item.name}
                </h2>
                <p className="text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonialsection;
