import { useEffect, useState, useContext } from 'react'
import axios from 'axios'
import CartContext from '../context/CartContext'
import Card from '../components/Card'

const Product = () => {
  const [data, setData] = useState([])
  const { addToCart, category } = useContext(CartContext) 

  const getData = async () => {
    let url = 'https://fakestoreapi.com/products';
    
    if (category !== 'all')
    {
      url = `https://fakestoreapi.com/products/category/${category}`;
    }
    try
    {
      const response = await axios.get(url);
      setData(response.data);
    } 
    catch (error)
    {
      console.log("Error fetching data", error);
    }
  }

  useEffect(() => {
    getData()
  }, [category]) 

  return (
    <div className='p-8 md:p-16 bg-slate-50 min-h-screen'>
      
      {/* Product page heading */}
      <div className='max-w-7xl mx-auto mb-20 text-center'>

           <span className='text-[10px] font-black uppercase tracking-[0.4em] text-indigo-600 mb-3 block'>
             Premium Selection
           </span>

           <h1 className='text-5xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase'>
            {category} Collection
           </h1>

           <div className='h-1.5 w-16 bg-indigo-600 mx-auto mt-6 rounded-full'/>

      </div>



      {/* Professional Responsive Grid */}
      <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12 justify-items-center'>

        {data.map((item) => (
            <Card 
              key={item.id} 
              id={item.id}
              src={item.image} 
              name={item.title} 
              price={item.price} 
              onAdd={() => addToCart(item)}
            />
        ))}
      </div>


      
      
      {/* Loading Placeholder (Optional) */}
      {data.length === 0 && (
        <div className='flex justify-center items-center py-20'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600'></div>
        </div>
      )}
    </div>
  )
}

export default Product