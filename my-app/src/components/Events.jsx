import { useState } from 'react'

const OurStory = () => {
  const storyCards = [
    {
      title: 'Spain Appetizer',
      description: ' totam rem aperiam per spicatis unde omnis iste natus.',
      image: 'https://i.pinimg.com/736x/9b/4d/f5/9b4df53f935b1fea8fe0115461cb37c9.jpg',
      link: '#'
    },
    {
      title: 'Wine and Cheese',
      description: ' totam rem aperiam per spicatis unde omnis iste natus.',
      image: 'https://i.pinimg.com/736x/6b/05/32/6b05326526d792ccc032087fe865f506.jpg',
      link: '#'
    },
    {
      title: 'Cups Of Coffee',
      description: ' totam rem aperiam per spicatis unde omnis iste natus.',
      image: 'https://i.pinimg.com/1200x/ee/10/a5/ee10a5c6589656649097ffbbf102e7ec.jpg',
      link: '#'
    }
  ]

  return (
    <section id="our-story" className="py-12 bg-white">
      <div className="container px-4 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 text-center">
          
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Our Story
          </h2>
          
        </div>
        
        {/* Story Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {storyCards.map((card, index) => (
            <div 
              key={index} 
              className="flex flex-col group"
            >
              {/* Card Image - Smaller size matching reference */}
              <div className="mb-4 rounded-lg overflow-hidden shadow-md mx-auto w-full max-w-[350px]">
                <img 
                  src={card.image} 
                  alt={card.title}
                  className="object-cover w-full h-40 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              
              {/* Card Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center group-hover:text-[#C8102E] transition-colors">
                {card.title}
              </h3>
              
              <p className="px-2 mb-4 text-sm text-center text-gray-600">
                {card.description}
              </p>
              
              {/* Read More Button */}
              <a 
                href={card.link} 
                className="inline-flex items-center justify-center mx-auto text-[#C8102E] font-medium hover:text-[#8B0000] transition-colors"
              >
                READ MORE
                <svg 
                  className="w-4 h-4 ml-1 transition-transform duration-300 transform group-hover:translate-x-1" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OurStory