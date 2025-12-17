"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      className="text-red-300 body-font"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="container px-5 py-8 mx-auto flex items-center sm:flex-row flex-col bg-blue-900">
        
        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Link
            href="/"
            className="flex title-font font-medium items-center md:justify-start justify-center text-red-300"
          >
            <img
              className="w-14 h-14 p-2 rounded-full"
              src="/logo-08.png"
              alt="logo"
            />
            <span className="ml-3 text-xl text-red-600">Huzaifa Calligraphy</span>
          </Link>
        </motion.div>

        {/* Copyright */}
        <motion.p
          className="text-sm text-red-300 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-red-950 sm:py-2 sm:mt-0 mt-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
        >
          © 2025 HuzaifaCalligraphy —
          <a
            href="mailto:Huzaifacaligraphy@gmail.com"
            className="text-red-300 ml-1"
          >
            Huzaifacaligraphy@gmail.com
          </a>
        </motion.p>

        {/* Social Icons */}
        <motion.span
          className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
        >
          {[1, 2, 3, 4].map((_, i) => (
            <motion.a
              key={i}
              className={`text-red-300 ${i !== 0 ? "ml-3" : ""}`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
            >
              {i === 0 && (
                <svg fill="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              )}
              {i === 1 && (
                <svg fill="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0016 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              )}
              {i === 2 && (
                <svg fill="none" stroke="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                </svg>
              )}
              {i === 3 && (
                <svg fill="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              )}
            </motion.a>
          ))}
        </motion.span>
      </div>
    </motion.footer>
  );
}

export default Footer;
