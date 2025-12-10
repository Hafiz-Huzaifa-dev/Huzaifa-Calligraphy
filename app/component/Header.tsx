import React from 'react'
import Link from 'next/link'
import Image from 'next/image';

function Home() {
  return (
    <header className="text-gray-600 body-font  flex justify-center items-center w-dvw mt-10  ">
      <div className="fixed m-auto    w-full bg-white  container mx-auto z-20 flex flex-wrap p-5 flex-col md:flex-row items-center">
        <Link href="/" className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
          <img className='w-15 h-15 text-white p-2 rounded-full' src="/logo.webp" alt="logo" />
          <span className="text-blue-600 ml-3 text-xl">Huzaifa Caligraphy</span>
        </Link>
        <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
          <Link href="/" className="mr-5 text-blue-600 hover:text-gray-900  transform transition-transform bg-black-500">
            Home
          </Link>
          <Link href="About" className="text-blue-600 mr-5 hover:text-gray-900">
            About
          </Link>
          <Link href="Service" className="text-blue-600 mr-5 hover:text-gray-900">
            Service
          </Link>
          <Link href="Contact" className="text-blue-600 mr-5 hover:text-gray-900">
            Contact
          </Link>
        </nav>
        
      </div>
    </header>
  );
};




export default Home
