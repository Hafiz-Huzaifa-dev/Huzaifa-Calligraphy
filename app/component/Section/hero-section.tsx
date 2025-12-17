"use client";

import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 
                     flex flex-col md:items-start md:text-left 
                     mb-16 md:mb-0 items-center text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900"
          >
            this is beautiful
            <br className="hidden lg:inline-block" />
            Huzaifa Caligraphy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8 leading-relaxed"
          >
            Grace flows through every stroke of the written word. In delicate curves,
            stories find their voice. Ink dances softly across the page like a quiet
            melody. Where letters meet art, beauty begins to speak.
          </motion.p>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.08 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <button
              className="inline-flex text-white bg-indigo-500 
                         border-0 py-2 px-6 focus:outline-none 
                         hover:bg-indigo-600 rounded text-lg"
            >
              Visit
            </button>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6"
        >
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="rounded-lg object-cover object-center"
            src="data:image/png;base64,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"
            alt="hero"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
