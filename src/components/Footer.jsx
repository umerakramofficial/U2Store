import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='bg-slate-950 text-slate-300 py-16 px-6 md:px-12 mt-auto border-t border-slate-900 font-sans antialiased'>
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16'>
        
        {/* Store Info */}
        <div className='flex flex-col gap-6'>
          <h2 className='text-2xl font-black uppercase tracking-tighter text-white'>
            U2<span className='text-indigo-500'> STORE</span>
          </h2>
          <p className='text-slate-400 leading-relaxed text-sm font-medium'>
            Your Own Store where you Get Premium Quality Electronics And Fashion Items Directly. We bridge the gap between quality and affordability with a seamless shopping experience.
          </p>
        </div>

        {/* Quick Links */}
        <div className='flex flex-col gap-6'>
          <h2 className='text-sm font-black uppercase tracking-[0.2em] text-white'>Quick Navigation</h2>
          <nav className='flex flex-col gap-3 text-sm font-semibold'>
            <Link to="/" className='hover:text-indigo-400 transition-all duration-300 flex items-center gap-2 group'>
               <span className='h:1px w-0 bg-indigo-400 group-hover:w-3 transition-all'></span> Home
            </Link>
            <Link to="/product" className='hover:text-indigo-400 transition-all duration-300 flex items-center gap-2 group'>
               <span className='h:1px w-0 bg-indigo-400 group-hover:w-3 transition-all'></span> All Products
            </Link>
            <Link to="/about" className='hover:text-indigo-400 transition-all duration-300 flex items-center gap-2 group'>
               <span className='h:1px w-0 bg-indigo-400 group-hover:w-3 transition-all'></span> Our Story
            </Link>
            <Link to="/contact" className='hover:text-indigo-400 transition-all duration-300 flex items-center gap-2 group'>
               <span className='h:1px w-0 bg-indigo-400 group-hover:w-3 transition-all'></span> Help & Support
            </Link>
          </nav>
        </div>

        {/* Social Media Links */}
        <div className='flex flex-col gap-6'>
          <h2 className='text-sm font-black uppercase tracking-[0.2em] text-white'>Connect with us</h2>
          <p className='text-slate-400 text-sm font-medium'>Join our community for exclusive drops and tech updates.</p>
          
          <div className='flex gap-3 mt-2'>
            
            {/* Facebook */}
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className='w-11 h-11 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 text-white transition-all duration-300 shadow-xl group'>
              <i className="ri-facebook-fill text-xl group-hover:scale-110 transition-transform"></i>
            </a>

            {/* Instagram */}
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className='w-11 h-11 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 text-white transition-all duration-300 shadow-xl group'>
              <i className="ri-instagram-line text-xl group-hover:scale-110 transition-transform"></i>
            </a>

            {/* Twitter */}
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className='w-11 h-11 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 text-white transition-all duration-300 shadow-xl group'>
              <i className="ri-twitter-x-line text-xl group-hover:scale-110 transition-transform"></i>
            </a>

            {/*  LinkedIn */}
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className='w-11 h-11 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 text-white transition-all duration-300 shadow-xl group'>
              <i className="ri-linkedin-box-fill text-xl group-hover:scale-110 transition-transform"></i>
            </a>

          </div>
        </div>

      </div>

      {/* Copyright Section */}
      <div className='border-t border-slate-500 mt-16 pt-8 flex justify-center items-center text-center text-[10px] font-medium uppercase tracking-[0.25em] text-slate-500'>
        <p>© 2026 U2Store. Made by U2Developers.</p>
      </div>
    </footer>
  )
}

export default Footer