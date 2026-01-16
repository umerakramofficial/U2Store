import React from 'react'

const About = () => {
  return (
    <div className='min-h-[70vh] flex flex-col justify-center items-center bg-slate-50 px-6 py-20 text-center relative overflow-hidden'>
        
    
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-100/30 rounded-full blur-3xl -z-10'></div>


        <span className='text-xs font-black uppercase tracking-[0.4em] text-indigo-600 mb-6'>
            Our Story
        </span>


        <h1 className='text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter'>
            About <span className='text-indigo-600'>U2Store</span>
        </h1>


        <p className='text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed font-medium'>
            Welcome to our store! We provide high-quality products directly. 
            Our mission is to give you the best shopping experience.
        </p>

        <div className='mt-12 group'>


            <div className='px-8 py-4 bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-slate-100 flex items-center gap-4 transition-all duration-500 hover:shadow-indigo-100 hover:shadow-xl'>

                <div className='w-2 h-2 bg-green-500 rounded-full animate-bounce'/>

                <span className='text-sm font-black uppercase tracking-widest text-black'>
                    Established 2026
                </span>
            </div>


        </div>

    
        <div className='mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full'>
            <div className='p-8 bg-indigo-600 rounded-3xl border border-slate-50 shadow-sm'>
                <h3 className='font-black text-white uppercase tracking-widest text-sm mb-2'>Quality</h3>
                <p className='text-white text-sm'>Handpicked premium items only.</p>
            </div>


            <div className='p-8 bg-indigo-600 rounded-3xl border border-slate-50 shadow-sm'>
                <h3 className='font-black text-white uppercase tracking-widest text-sm mb-2'>Secure Commerce</h3>
                <p className='text-white text-sm'>Every transaction is protected by industry-leading encryption to ensure your data stays private.</p>
            </div>


            <div className='p-8 bg-indigo-600 rounded-3xl border border-slate-50 shadow-sm'>
                <h3 className='font-black text-white uppercase tracking-widest text-sm mb-2'>Support</h3>
                <p className='text-white text-sm'>24/7 dedicated customer care.</p>
            </div>


        </div>
    </div>
  )
}

export default About