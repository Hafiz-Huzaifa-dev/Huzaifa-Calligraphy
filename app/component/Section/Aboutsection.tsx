import React from 'react'
import image from 'next/image'

function Aboutsection() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto flex flex-wrap">

        {/* Left Content */}
        <div className="flex flex-wrap -mx-4 mt-auto mb-auto lg:w-1/2 sm:w-2/3 content-start sm:pr-10">
          
          <div className="w-full sm:p-4 px-4 mb-6">
            <h1 className="title-font font-medium text-xl mb-2 text-gray-900">
              This is Beautiful Caligraphy
            </h1>
            <div className="leading-relaxed">
              In the gentle dance of ink and imagination, each stroke whispers a story of grace. Letters curve like silent waves, carrying emotions that words alone cannot hold.Within these flowing lines, beauty finds its voice, and the heart finds its calm.
            </div>
          </div>

          {/* Stats Boxes */}
          <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
            <h2 className="title-font font-medium text-3xl text-gray-900">2.7K</h2>
            <p className="leading-relaxed">Users</p>
          </div>

          <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
            <h2 className="title-font font-medium text-3xl text-gray-900">1.8K</h2>
            <p className="leading-relaxed">Subscribes</p>
          </div>

          <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
            <h2 className="title-font font-medium text-3xl text-gray-900">35</h2>
            <p className="leading-relaxed">Downloads</p>
          </div>

          <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2">
            <h2 className="title-font font-medium text-3xl text-gray-900">4</h2>
            <p className="leading-relaxed">Products</p>
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-6 sm:mt-0">
         <img className='object-cover object-center w-full h-full' src="data:image/png;base64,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" alt="About" width={600} height={300} />
        </div>
      </div>
    </section>
  );
};

export default Aboutsection
