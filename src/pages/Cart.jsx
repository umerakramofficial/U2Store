import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import CartContext from '../context/CartContext'

const Cart = () => {
const { cart, removeFromCart } = useContext(CartContext)

  // 2. Total Bill Calculate karne
  let totalBill = 0;
  cart.forEach((item) => {
  totalBill = totalBill + item.price;

  });



  return (
    <div className='p-8 bg-slate-50 min-h-screen'>

      {/* Page Header */}

      <div className='max-w-4xl mx-auto mb-16 text-center'>

       <span className='text-[10px] font-black uppercase tracking-[0.4em] text-indigo-600 mb-2 block'>Your Selection</span>

       <h1 className='text-5xl font-black text-slate-900 tracking-tighter uppercase'>Shopping Bag</h1>

       <div className='h-1.5 w-12 bg-indigo-600 mx-auto mt-4 rounded-full'/>

      </div>



      <div className='max-w-4xl mx-auto'>

        {cart.length === 0 ? (

          /* Empty State: Modern & Minimalist */

          <div className='text-center py-24 bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-100 px-6'>

             <div className='text-6xl mb-6 opacity-20'>🛒</div>

             <h2 className='text-2xl text-slate-400 font-bold tracking-tight'>Your Cart is Empty!</h2>

             <p className='text-slate-400 text-sm mt-2 mb-8'>Looks like you haven't added anything yet.</p>

             <Link
                to="/product"

                className="inline-block bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200"
             >
                Start Shopping
             </Link>

          </div>

        ) : (

          <div className='flex flex-col gap-8'>

            {/* Items List */}

            <div className='flex flex-col gap-4'>

              {cart.map((item, index) => (

                <div

                  key={index}

                  className='group bg-white p-6 rounded-[2rem] flex flex-col sm:flex-row items-center justify-between border border-slate-100 hover:shadow-[0_20px_50px_rgba(0,0,0,0.04)] transition-all duration-500'

                >

                  <div className='flex items-center gap-8'>

                    {/* Item Image Container */}

                    <div className='h-24 w-24 bg-slate-50 rounded-2xl flex items-center justify-center p-4 group-hover:scale-105 transition-transform duration-500'>
                      <img src={item.image} alt={item.title} className='h-full w-full object-contain' />
                    </div>

                   
                    <div>
                      <h2 className='font-black text-slate-900 line-clamp-1 w-48 md:w-80 text-lg tracking-tight capitalize'>
                        {item.title}
                      </h2>
                      <p className='text-indigo-600 font-black text-xl mt-1'>${item.price}</p>
                    </div>


                  </div>

                 

                  <button

                    onClick={() => removeFromCart(index)}

                    className='mt-4 sm:mt-0 text-red-400 text-xs font-black uppercase tracking-widest hover:text-red-600 transition-colors p-2'

                  >

                    Remove Item

                  </button>

                </div>

              ))}

            </div>



            {/* Checkout Summary Card*/}

            <div className='mt-8 p-10 bg-slate-950 text-white rounded-[3rem] shadow-2xl relative overflow-hidden'>

                {/* Decorative glow */}

                <div className='absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -mr-20 -mt-20'></div>

                <div className='relative z-10'>

                  <div className='flex flex-col gap-4 mb-10'>

                    <div className='flex justify-between items-center text-sm font-bold uppercase tracking-[0.2em] text-slate-400'>

                      <span>Items Subtotal ({cart.length})</span>

                      <span>${totalBill.toFixed(2)}</span>

                    </div>

                    <div className='flex justify-between items-center text-sm font-bold uppercase tracking-[0.2em] text-slate-400'>

                      <span>Shipping Cost</span>

                      <span className='text-emerald-400'>Free</span>cd 

                    </div>

                   

                    <div className='h-[1px] w-full bg-slate-800 my-2'></div>

                   

                    <div className='flex justify-between items-center'>

                      <span className='text-sm font-black uppercase tracking-[0.3em]'>Grand Total</span>

                      <span className='text-4xl font-black text-white tracking-tighter'>

                        ${totalBill.toFixed(2)}

                      </span>

                    </div>

                  </div>

                 

                  <Link to="/checkout">

                    <button className='w-full bg-indigo-600 text-white py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl hover:bg-white hover:text-slate-950 active:scale-95 transition-all duration-500'>

                        PROCEED TO CHECKOUT

                    </button>

                  </Link>

                 

                  <p className='text-center mt-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest'>

                    Secure encrypted checkout enabled

                  </p>

                </div>

            </div>

          </div>

        )}

      </div>

    </div>

  )

}



export default Cart