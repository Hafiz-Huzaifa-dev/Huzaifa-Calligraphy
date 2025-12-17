"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="text-red-300 body-font relative">
      <div className="container px-5 py-24 mx-auto bg-blue-950">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col text-center w-full mb-12"
        >
          <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-red-600">
            Contact Us
          </h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
            Whatever cardigan tote bag tumblr hexagon brooklyn asymmetrical gentrify.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:w-1/2 md:w-2/3 mx-auto"
        >
          <div className="flex flex-wrap -m-2">

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="p-2 w-1/2"
            >
              <label className="leading-7 text-sm text-red-600">Name</label>
              <input className="w-full bg-blue-700 rounded border border-blue-700 focus:ring-2 focus:ring-indigo-700 py-1 px-3" />
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="p-2 w-1/2"
            >
              <label className="leading-7 text-sm text-red-600">Email</label>
              <input className="w-full bg-blue-700 rounded border border-blue-700 focus:ring-2 focus:ring-indigo-700 py-1 px-3" />
            </motion.div>

            {/* Message */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="p-2 w-full"
            >
              <label className="leading-7 text-sm text-red-600">Message</label>
              <textarea className="w-full bg-blue-700 rounded border border-blue-700 h-32 py-1 px-3 resize-none" />
            </motion.div>

            {/* Button */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="p-2 w-full"
            >
              <button className="flex mx-auto text-red-300 bg-indigo-9500 py-2 px-8 rounded hover:bg-red-900">
                Visit
              </button>
            </motion.div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="p-2 w-full pt-8 mt-8 border-t border-red-500 text-center"
            >
              <a className="text-red-300">Huzaifa@gmail.com</a>
              <p className="leading-normal my-5">
                49 Smith St.
                <br />
                Saint Cloud, MN 56301
              </p>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
