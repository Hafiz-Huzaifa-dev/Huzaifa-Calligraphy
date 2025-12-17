"use client";

import React from "react";
import { motion } from "framer-motion";

function Section() {
  return (
    <section className="text-red-300 body-font">
      <div className="container px-5 py-24 mx-auto flex flex-wrap bg-blue-950">

        {/* Left Content */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap -mx-4 mt-auto mb-auto lg:w-1/2 sm:w-2/3 content-start sm:pr-10"
        >
          <div className="w-full sm:p-4 px-4 mb-6">
            <h1 className="title-font font-medium text-xl mb-2 text-red-600">
              This is Beautiful Caligraphy
            </h1>
            <p className="leading-relaxed">
              In the gentle dance of ink and imagination, each stroke whispers a story of grace.
            </p>
          </div>

          {/* Stats Boxes */}
          {[ 
            { value: "2.7K", label: "Users" },
            { value: "1.8K", label: "Subscribes" },
            { value: "35", label: "Downloads" },
            { value: "4", label: "Products" }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-4 sm:w-1/2 lg:w-1/4 w-1/2"
            >
              <h2 className="title-font font-medium text-3xl text-red-600">
                {item.value}
              </h2>
              <p className="leading-relaxed">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-6 sm:mt-0"
        >
          <img
            className="object-cover object-center w-full h-full"
            src="/logo-10.png"
            alt="About"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Section;
