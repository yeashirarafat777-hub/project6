import { useState } from 'react'

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section className="relative overflow-hidden bg-white section-padding">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary"></div>
      </div>

      <div className="relative z-10 container-custom">
        <div className="mx-auto text-center">
          {/* Wider container with less padding */}
          <div className="relative p-3 overflow-hidden text-white bg-gray-900 rounded-lg group">
            
            {/* Ultra Wide Video Container */}
            <div className="relative mb-3 overflow-hidden rounded-lg">
              <div className="relative bg-gray-800 aspect-[25/8]"> {/* Very wide aspect ratio */}
                {isPlaying ? (
                  <iframe
                    src="https://www.youtube.com/embed/xPPLbEFbCAo?autoplay=1&controls=1&modestbranding=1&rel=0"
                    title="Favor Haven Restaurant Experience"
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="relative w-full h-full cursor-pointer" onClick={() => setIsPlaying(true)}>
                    <img 
                      src="https://img.youtube.com/vi/xPPLbEFbCAo/maxresdefault.jpg"
                      alt="Favor Haven Restaurant Video"
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 transition-colors duration-300 bg-black/20 hover:bg-black/10"></div>
                    
                    {/* Centered Play Button */}
                    <div className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                      <div className="flex items-center justify-center w-12 h-12 transition-all duration-300 rounded-full bg-primary hover:scale-110 hover:bg-amber-600 md:w-14 md:h-14">
                        <span className="text-lg text-white">▶</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Compact Text Content */}
            <div className="px-2 pb-2">
              <h3 className="mb-1 font-serif text-lg font-bold md:text-xl">
                Experience the art of dining through flavors that tell a story
              </h3>
              <p className="text-sm text-gray-300 md:text-base">
                Watch how every dish is crafted with passion, freshness, and love for food.
              </p>
            </div>

            {isPlaying && (
              <button 
                onClick={() => setIsPlaying(false)}
                className="absolute z-20 px-2 py-1 text-xs text-white transition-colors duration-300 rounded top-1 right-1 bg-black/80 hover:bg-black"
              >
                Close
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default VideoSection