"use client";

import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="text-red-300 body-font">
      <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center bg-blue-950">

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
            className="title-font sm:text-4xl text-3xl mb-4 font-medium text-red-600"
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
              className="inline-flex text-red-300 bg-red-950 
                         border-0 py-2 px-6 focus:outline-none 
                         hover:bg-red-900 rounded text-lg"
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
            src="/logo-09.png"
            alt="hero"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
