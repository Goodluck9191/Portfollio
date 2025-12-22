
import React from 'react'
import person from '../assets/person.svg'
import person2 from '../assets/person2.jpeg'



const testimonals = [
    {
      name:"Sarah Chen" ,
      role:"Senear Developer", 
      image: person,
      content:"This AI-powered development platform has revolutionized how we write code. The intelligent suggestions save hours every day."
    },
    {
      name:"Goodluck Prosper" ,
      role:"Tech Lead", 
      image: person2,
      content:"This AI-powered development platform has revolutionized how we write code. The intelligent suggestions save hours every day."
    },
    {
      name:"Emil Watson" ,
      role:"CTO", 
      image: person,
      content:"This AI-powered development platform has revolutionized how we write code. The intelligent suggestions save hours every day."
    },
]

const Testimonials = () => {
  return (
    <section id='testimonials' className='py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative'>

      <div className='max-w-7xl mx-auto'>
        <div className='flex flex-col lg:flex-row  items-start gap-8 sm:gap-12 lg:gap-16'>
          {/* Left Side - header*/}
          <div className='lg:w-1/2 w-full text-center lg:text-left'>
            <h2 className='text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6'>
              What the developers say about us
            </h2>
            <p className='text-gray-400 text-base text-xl sm:text-lg max-w-2xl mx-auto'>
                Everything you need to build, test, and deploy application with AI-powered development tools
            </p>
          </div>

          {/* Right side */}
          <div className='lg:w-1/2 w-full'>
            <div className='space-y-6 sm:space-y-8 '>
              {testimonals.map((testimonal, key) => (
                <div key={key} className='bg-slate-900/50 p-5 sm:p-6 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl  '>
                  <div className='flex items-start space-x-3 sm:space-x-4'>
                    <div className='flex-shrink-0'>
                      <div className='text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r form-blue-400 to-cyan-400 bg-clip-text text-transparent'>"</div>
                    </div>
                  </div>
                  <div className='flex-grow' >
                    <p className='text-white text-base sm:text-lg leading-relaxed mb-3 sm:mb-4'>{testimonal.content}</p>
                    <div className='flex items-center space-x-2 sm:space-x-3'>
                      <img src={testimonal.image} alt={testimonal.name} className='w-10 h-10 sm:h-12 sm:w-12 rounded-full object-cover' />
                    </div>
                    <div>
                      <h4 className='font-semibold text-white text-sm sm:text-base'>{testimonal.name}</h4>
                      <p className='text-xs sm:text-sm text-gray-400'>{testimonal.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>


          </div>

        </div>
      </div>     
    </section>
    
  )
}

export default Testimonials
