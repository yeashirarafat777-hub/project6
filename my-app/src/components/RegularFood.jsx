import { useState } from 'react'

const HomeFood = () => {
  return (
    <section id="home-food" className="relative py-6 overflow-hidden bg-white">
      <div className="container px-4 mx-auto">
        <div className="flex items-center mb-6">
          <div className="w-16 h-16">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 10 L60 30 L50 50 L40 30 Z" fill="#4CAF50" />
              <path d="M50 10 L60 30 L50 50 L40 30 Z" fill="#4CAF50" transform="rotate(60 50 30)" />
              <path d="M50 10 L60 30 L50 50 L40 30 Z" fill="#4CAF50" transform="rotate(120 50 30)" />
              <path d="M50 10 L60 30 L50 50 L40 30 Z" fill="#4CAF50" transform="rotate(180 50 30)" />
              <path d="M50 10 L60 30 L50 50 L40 30 Z" fill="#4CAF50" transform="rotate(240 50 30)" />
              <path d="M50 10 L60 30 L50 50 L40 30 Z" fill="#4CAF50" transform="rotate(300 50 30)" />
              <circle cx="50" cy="60" r="10" fill="#4CAF50" />
              <text x="50" y="80" textAnchor="middle" fontFamily="Arial" fontSize="8" fill="#4CAF50">Gurukul</text>
              <text x="50" y="90" textAnchor="middle" fontFamily="Arial" fontSize="4" fill="#4CAF50">BIG FOR DIETS</text>
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left Side - 4 Image Boxes with Hover Effects */}
          <div className="grid grid-cols-2 gap-4">
            {/* Top-left box with hover effect */}
            <div className="relative rounded-xl overflow-hidden h-[200px] shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <img 
                src="https://i.pinimg.com/1200x/be/d4/cf/bed4cfa211e89b9c5fd286d648206ec9.jpg" 
                alt="Rice dish" 
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 transition-all duration-300 bg-black bg-opacity-20 hover:bg-opacity-25"></div>
            </div>
            
            {/* Top-right box with hover effect */}
            <div className="relative rounded-xl overflow-hidden h-[200px] shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <img 
                src="https://i.pinimg.com/736x/87/06/68/870668ff692431878d58b1e3c03c9d87.jpg" 
                alt="Curry dish" 
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 transition-all duration-300 bg-black bg-opacity-20 hover:bg-opacity-25"></div>
            </div>
            
            {/* Bottom-left box with hover effect */}
            <div className="relative rounded-xl overflow-hidden h-[200px] shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <img 
                src="https://i.pinimg.com/1200x/14/fd/b1/14fdb1127c5b833bf8018cf60e138579.jpg" 
                alt="Main dish" 
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 transition-all duration-300 bg-black bg-opacity-20 hover:bg-opacity-25"></div>
            </div>
            
            {/* Bottom-right box with hover effect */}
            <div className="relative rounded-xl overflow-hidden h-[200px] shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <img 
                src="https://i.pinimg.com/736x/a1/e7/3f/a1e73f28582faaad268741b74e563861.jpg" 
                alt="Yellow curry" 
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 transition-all duration-300 bg-black bg-opacity-20 hover:bg-opacity-25"></div>
            </div>
          </div>

          {/* Right Side - Text */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#333] mb-2">
              GET HOME FOOD
            </h1>
            <p className="text-base sm:text-lg font-semibold text-[#333] mb-4">
              AT YOUR DOORSTEP
            </p>
            <div className="w-12 h-1 mx-auto bg-[#333] mb-4"></div>
            <p className="text-sm sm:text-base text-[#333] mb-4">
              Food that reminds you of motherhood.
            </p>
            <p className="text-xs sm:text-sm text-[#333] mb-4">
              Tasty and Healthy both North & South Indian Food<br/>
              Veg Home Made Hygienic Food<br/>
              Breakfast | Lunch | Dinner<br/>
              Non Veg Hygienic Food
            </p>
            <div className="bg-[#f8f8f8] p-2 sm:p-4 mb-4">
              <p className="text-sm sm:text-xl font-bold text-[#333]">
                 FREE HOME DELIVERY
              </p>
            </div>

            {/* Delivery Boy */}
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="40" width="60" height="20" rx="5" fill="#FF5722"/>
                  <circle cx="30" cy="60" r="5" fill="#333"/>
                  <circle cx="70" cy="60" r="5" fill="#333"/>
                  <path d="M30 50 L70 50" stroke="#333" strokeWidth="2"/>
                  <path d="M40 30 L60 30" stroke="#333" strokeWidth="2"/>
                </svg>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-[#333]">
                  Get in Touch
                </p>
                <p className="text-lg sm:text-2xl font-bold text-[#333]">
                  9742117745
                </p>
              </div>
            </div>

            {/* Address */}
            <p className="text-xs sm:text-sm text-[#333] mb-2">
              House Number #51, 3th Cross, 24th Main Road, Puttenatalli,<br/>
              JP nagar 7th Phase, Near Pavithra Apartment, Bangalore-560078
            </p>

            {/* Social Icons */}
            <div className="flex space-x-1">
              <div className="w-4 h-4 bg-[#333] rounded-full"></div>
              <div className="w-4 h-4 bg-[#333] rounded-full"></div>
              <div className="w-4 h-4 bg-[#333] rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeFood