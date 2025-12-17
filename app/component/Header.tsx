"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

function Home() {
  return (
    <motion.header
      className="text-white body-font flex justify-center items-center w-fullsacreen mt-10 "
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        className="fixed m-auto w-full bg-blue-900 container mx-auto z-20 flex flex-wrap p-5 flex-col md:flex-row items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Logo */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/"
            className="flex title-font font-medium items-center text-white mb-4 md:mb-0"
          >
            <img
              className="w-14 h-14 p-2 rounded-full"
              src="/logo-08.png"
              alt="logo"
            />
            <span className="text-red-600 ml-3 text-xl">
              Huzaifa Calligraphy
            </span>
          </Link>
        </motion.div>

        {/* Navigation */}
        <motion.nav
          className="md:ml-auto flex flex-wrap items-center text-base justify-center"
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {["Home", "About", "Service", "Contact"].map((item, index) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={item === "Home" ? "/" : `/${item}`}
                className="mr-5 text-red-400 hover:text-red-600"
              >
                {item}
              </Link>
            </motion.div>
          ))}
        </motion.nav>
      </motion.div>
    </motion.header>
  );
}

export default Home;
