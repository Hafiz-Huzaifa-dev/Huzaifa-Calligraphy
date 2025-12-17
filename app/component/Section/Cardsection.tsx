"use client";

import React from "react";
import { motion } from "framer-motion";

export function Cardsection() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">

        {/* Section Animation */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap -m-4"
        >

          {/* CARD DATA */}
          {[
            {
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdpcyX7PRmq4cgx0J5AQ8vOHUEqt788DBRDg&s",
              views: "1.6M",
              comments: "220K",
            },
            {
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeZ0fh2xQ0oTZJeV-CBDsH66wYPIUH2gqEoA&s",
              views: "2.4M",
              comments: "345K",
            },
            {
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKlMINxSp5OgLxYCQ7ucFbcnVxUDo37ZTIVg&s",
              views: "987K",
              comments: "87.5K",
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="p-4 md:w-1/3"
            >
              <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                <img
                  className="lg:h-48 md:h-36 w-full object-cover object-center"
                  src={card.img}
                  alt="Card"
                />

                <div className="p-6">
                  <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">
                    CATEGORY
                  </h2>

                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Arts
                  </h1>

                  <p className="leading-relaxed mb-3">
                    Every moment holds a story, every glance sparks a memory. Let this image remind you of beauty in simplicity.
                  </p>

                  <div className="flex items-center flex-wrap">
                    <a className="text-indigo-500 inline-flex items-center cursor-pointer">
                      Learn More
                      <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14"></path>
                        <path d="M12 5l7 7-7 7"></path>
                      </svg>
                    </a>

                    <span className="text-gray-400 mr-3 inline-flex items-center lg:ml-auto ml-auto text-sm pr-3 py-1 border-r-2 border-gray-200">
                      👁 {card.views}
                    </span>

                    <span className="text-gray-400 inline-flex items-center text-sm">
                      💬 {card.comments}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

        </motion.div>
      </div>
    </section>
  );
}
