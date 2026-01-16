import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import CartContext from '../context/CartContext'

const Home = () => {
  const navigate = useNavigate() 
  const { setCategory } = useContext(CartContext) 

  const categories = [
    { name: "Electronics", icon: "ri-macbook-fill", color: "bg-white text-indigo-600" },
    { name: "Jewelery", icon: "ri-vip-diamond-fill", color: "bg-white text-indigo-600" },
    { name: "Men's Clothing", icon: "ri-shirt-fill", color: "bg-white text-indigo-600" },
    { name: "Women's Clothing", icon: "ri-handbag-fill", color: "bg-white text-indigo-600" }
  ]

  const handleCategoryClick = (name) => {
    setCategory(name.toLowerCase()); 
    navigate('/product'); 
  }

  return (
    <div className='bg-white min-h-screen font-sans antialiased'>
      
      {/* 1. HERO SECTION */}
      <section className='relative flex flex-col justify-center items-center h-[750px] bg-slate-950 text-white text-center px-6 overflow-hidden'>
        <div className='absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950'>
        </div>
        
        <div className='relative z-10 max-w-4xl flex flex-col items-center'>

          <span className='inline-block py-1.5 px-4 mb-8 border border-slate-800 rounded-full text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em] bg-slate-900/50'>
            Premium Experience 2026
          </span>


          <h1 className='text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none'>
            UP TO <span className='text-indigo-500 italic'>50%</span> OFF
          </h1>


          <p className='text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium text-slate-400 leading-relaxed'>
            Experience the future of shopping with our curated collection of premium electronics and high-end fashion.
          </p>


          <button  onClick={() => { setCategory('all'); navigate('/product'); }} 
            className='group relative bg-white text-slate-950 px-14 py-5 rounded-2xl text-[10px] font-black tracking-[0.2em] hover:bg-indigo-600 hover:text-white transition-all duration-500 active:scale-95 uppercase shadow-2xl'
          >
            EXPLORE COLLECTION
          </button>

          {/* Trust Bar inside Hero */}
          <div className='mt-24 grid grid-cols-3 gap-8 md:gap-16 border-t border-slate-800 pt-12 w-full max-w-3xl'>

            <div className='flex flex-col items-center gap-3 group'>
              <i className="ri-truck-line text-2xl text-indigo-500 group-hover:scale-110 transition-transform"></i>
              <span className='text-[9px] font-black uppercase tracking-[0.2em] text-slate-500'>Fast Delivery</span>
            </div>


            <div className='flex flex-col items-center gap-3 group border-x border-slate-800 px-4'>
              <i className="ri-shield-check-fill text-2xl text-indigo-500 group-hover:scale-110 transition-transform"></i>
              <span className='text-[9px] font-black uppercase tracking-[0.2em] text-slate-500'>Secure Payment</span>
            </div>


            <div className='flex flex-col items-center gap-3 group'>
              <i className="ri-refresh-fill text-2xl text-indigo-500 group-hover:scale-110 transition-transform"></i>
              <span className='text-[9px] font-black uppercase tracking-[0.2em] text-slate-500'>Easy Returns</span>
            </div>

          </div>
        </div>
      </section>

      <section className='py-10 px-6 bg-slate-50 border-y border-slate-100'>
        <div className='container mx-auto max-w-7xl'>
          <div className='flex flex-col items-center mb-16'>
            <h2 className='text-[10px] font-black text-indigo-600 uppercase tracking-[0.5em] mb-3'>Explore</h2>
            <h3 className='text-4xl font-black text-slate-900 uppercase tracking-tighter'>Browse Categories</h3>
            <div className='h-1 w-12 bg-indigo-600 mt-4 rounded-full'></div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
            {categories.map((cat, index) => (
              <div 
                key={index} 
                onClick={() => handleCategoryClick(cat.name)} 
                className={`group ${cat.color} p-12 rounded-[2.5rem] flex flex-col items-center justify-center cursor-pointer border border-slate-200 hover:border-indigo-200 hover:shadow-[0_30px_60px_rgba(79,70,229,0.08)] transition-all duration-500 ease-out`}
              >
                <div className='text-6xl mb-6 transition-transform duration-500 group-hover:scale-110'>
                  <i className={cat.icon}></i>
                </div>
                <h3 className='font-bold text-slate-900 text-sm uppercase tracking-widest text-center'>{cat.name}</h3>
                <span className='mt-4 text-[9px] font-black opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest text-indigo-600'>Discover More →</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*  PROMOTION BANNER */}
      <section className='py-20 px-6 bg-indigo-400'>
        <div 
          style={{ backgroundImage: 'linear-gradient(to right, rgba(15, 23, 42, 0.95), rgba(15, 23, 42, 0.6)), url("https://img.freepik.com/free-photo/shop-clothing-clothes-shop-hanger-modern-shop-boutique_1150-8886.jpg")' }}
          className='max-w-7xl mx-auto h-[450px] bg-cover bg-center flex flex-col justify-center items-start px-12 md:px-24 rounded-[4rem] text-white shadow-2xl relative overflow-hidden group'
        >
          <div className='relative z-10 max-w-md'>

            <span className='text-indigo-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block'>
              Limited Offer
            </span>

            <h2 className='text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tighter uppercase'>
              Exclusive Summer <br/> Collection
            </h2>

            <p className='text-slate-300 mb-8 font-medium leading-relaxed'>
              Don't miss out on our limited time offers. Quality meets innovation in every piece.
            </p>
            
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home