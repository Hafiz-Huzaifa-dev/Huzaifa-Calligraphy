"use client";

import React from "react";
import { motion } from "framer-motion";

function Section() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto flex flex-wrap">

        {/* Left Content */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap -mx-4 mt-auto mb-auto lg:w-1/2 sm:w-2/3 content-start sm:pr-10"
        >
          <div className="w-full sm:p-4 px-4 mb-6">
            <h1 className="title-font font-medium text-xl mb-2 text-gray-900">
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
              <h2 className="title-font font-medium text-3xl text-gray-900">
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
            src="data:image/jpeg;base64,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"
            alt="About"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Section;
