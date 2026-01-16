import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom'; 
import axios from 'axios';
import CartContext from '../context/CartContext';

const ProductDetail = () => {
  // Logic bilkul wahi hai jo aapne provide kiya tha
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  // Sir wala Axios + useEffect pattern
  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  // Loading State with modern styling
  if (!product) return (
    <div className="flex flex-col justify-center items-center min-h-[60vh] gap-4">
        <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600'></div>
        <p className='text-slate-400 font-bold animate-pulse uppercase tracking-widest text-xs'>Loading Product Details...</p>
    </div>
  );

  return (
    <div className='bg-slate-50 min-h-screen py-16 px-6 md:px-12'>
      <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start'>
        
        {/* 1. Product Image: Premium Container */}
        <div className='bg-white p-12 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-100 sticky top-32'>
          <img 
            src={product.image} 
            alt={product.title} 
            className='max-h-[500px] w-full object-contain hover:scale-105 transition-transform duration-700' 
          />
        </div>

        {/* 2. Product Information */}
        <div className='flex flex-col gap-6 py-4'>
          
          {/* Category Tag */}
          <span className='bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full w-fit font-black text-[10px] uppercase tracking-[0.3em]'>
            {product.category}
          </span>
          
          {/* Title */}
          <h1 className='text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight capitalize'>
            {product.title}
          </h1>
          
          {/* Rating Section */}
          <div className='flex items-center gap-4'>
            <div className='flex items-center gap-1 bg-amber-50 text-amber-600 px-3 py-1 rounded-lg font-black text-sm'>
                <span>⭐</span>
                <span>{product.rating?.rate}</span>
            </div>
            <span className='text-slate-400 font-bold text-sm uppercase tracking-widest'>
                {product.rating?.count} verified reviews
            </span>
          </div>

          {/* Description */}
          <div className='h-[2px] w-12 bg-indigo-600 rounded-full my-2'></div>
          <p className='text-slate-600 text-lg leading-relaxed font-medium'>
            {product.description}
          </p>

          {/* Price & Action Section */}
          <div className='flex flex-col gap-8 mt-10 border-t border-slate-100 pt-10'>
            <div className='flex flex-col gap-1'>
                <span className='text-[10px] font-black uppercase tracking-widest text-slate-400'>Current Price</span>
                <span className='text-5xl font-black text-slate-900 tracking-tighter'>${product.price}</span>
            </div>

            <button 
              onClick={() => addToCart(product)}
              className='w-full md:w-fit bg-slate-900 text-white px-16 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-slate-200 hover:bg-indigo-600 active:scale-95 transition-all duration-500'
            >
              Add to Shopping Bag
            </button>
            
            {/* Trust Badges */}
            <div className='flex gap-8 mt-4'>
                <div className='flex items-center gap-2'>
                    <span className='text-indigo-600'>✔️</span>
                    <span className='text-[10px] font-black uppercase text-slate-400 tracking-widest'>Original Product</span>
                </div>
                <div className='flex items-center gap-2'>
                    <span className='text-indigo-600'>✔️</span>
                    <span className='text-[10px] font-black uppercase text-slate-400 tracking-widest'>Fast Delivery</span>
                </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;