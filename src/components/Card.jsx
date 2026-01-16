import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({ id, src, name, price, onAdd }) => {
  return (
    <div className="group bg-white border border-slate-100 p-4 rounded-[2rem] flex flex-col justify-between w-full sm:w-72 hover:shadow-[0_20px_50px_rgba(79,70,229,0.1)] transition-all duration-500 ease-out relative overflow-hidden">
      
      {/* 1. Image Container: Subtle background and zoom effect */}
      <Link to={`/product/${id}`} className='relative h-64 w-full mb-6 bg-slate-50 rounded-[1.5rem] flex items-center justify-center p-8 overflow-hidden'>
        <img 
          src={src} 
          alt={name} 
          className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-700 ease-in-out" 
        />
        {/* Hover overlay hint */}
        <div className='absolute inset-0 bg-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
      </Link>


      
      <div className='px-2'>

        {/* Premium */}
        <p className='text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 mb-1 opacity-80'>Premium Quality</p>


        {/* Product title */}
        <Link to={`/product/${id}`}>
          <h2 className="text-lg font-bold text-slate-900 line-clamp-2 h-14 leading-tight group-hover:text-indigo-600 transition-colors duration-300">
            {name}
          </h2>
        </Link>


        {/* Price */}
        <div className='flex items-center justify-between mt-4 mb-2'>
            <h3 className="text-2xl font-black text-slate-900 tracking-tighter">
                ${price}
            </h3>
            <span className='text-[10px] font-bold text-green-500 uppercase tracking-widest'>In Stock</span>
        </div>
      </div>




      {/* Add to Cart Button */}
      <button 
        onClick={onAdd}
        style={{ cursor: 'pointer' }}
        className='w-full bg-slate-900 text-white py-4 rounded-2xl mt-4 font-bold text-xs uppercase tracking-[0.15em] active:scale-95 transition-all duration-300 hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-200'
      >
        Add to Cart
      </button>
    </div>
  )
}

export default Card