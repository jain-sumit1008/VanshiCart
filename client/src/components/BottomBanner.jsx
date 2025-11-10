import React from 'react'
import { assets, features } from '../assets/assets'

const BottomBanner = () => {
  return (
   <div className="relative mt-24">
  <img src={assets.bottom_banner_image} alt="banner"
    className="w-full hidden md:block rounded-2xl"
  />
  <img src={assets.bottom_banner_image_sm} alt="banner"
    className="w-full md:hidden rounded-2xl"
  />

  <div className="absolute 
        inset-0 
        flex 
        items-start
        justify-start 
        md:justify-end 
        px-6 md:px-20
        mt-0 md:mt-0">
    <div className='mt-32'>
      <h1 className="text-2xl md:text-3xl font-semibold text-primary mb-6">
        Why are the Best
      </h1>
      {features.map((features, index) => (
        <div key={index} className="flex items-center gap-4 mt-4">
          <img src={features.icon} alt={features.title} className="md:w-11 w-9" />
          <div>
            <h3 className="text-lg md:text-xl font-semibold">{features.title}</h3>
            <p className="text-gray-500/70 text-xs md:text-sm">{features.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>
  )
}

export default BottomBanner
