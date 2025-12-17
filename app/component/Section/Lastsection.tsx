"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const Testimonials = [
  {
    name: "HOLDEN CAULFIELD",
    role: "Senior Product Designer",
    img: "/logo.webp",
    text: "Edison bulb retro cloud bread echo park, helvetica stumptown taiyaki taxidermy 90's cronut +1 kinfolk.",
  },
  {
    name: "ALPER KAMU",
    role: "UI Developer",
    img: "/logo-07.png",
    text: "Single-origin coffee ennui shaman taiyaki vape DIY tote bag drinking vinegar cronut.",
  },
  {
    name: "HENRY LETHAM",
    role: "CTO",
    img: "/logo-06.png",
    text: "Echo park helvetica stumptown taiyaki taxidermy 90's cronut +1 kinfolk.",
  },
];

const Testimonialsection: React.FC = () => {
  return (
    <section className="text-red-300 body-font ">
      <div className="container px-5 py-24 mx-auto bg-blue-500">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap -m-4"
        >
          {Testimonials.map((item, index) => (
            <motion.div
              key={index}
              className="lg:w-1/3 lg:mb-0 mb-6 p-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="h-full text-center text-red-300 from-neutral-50 p-6 rounded-lg shadow-md bg-blue-950">
                <motion.div
                  whileHover={{ rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="w-20 h-20 mb-8 object-cover object-center rounded-full inline-block border-2 border-blue-200 bg-blue-100"
                  />
                </motion.div>

                <p className="leading-relaxed mb-4">{item.text}</p>

                <span className="inline-block h-1 w-10 rounded bg-red-950 mb-4"></span>

                <h2 className="text-red-600 font-medium title-font tracking-wider text-sm">
                  {item.name}
                </h2>
                <p className="text-red-300">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonialsection;
