'use client';
import { useState } from "react";

interface Product{
  id:number;
  description:string;
  price:number;
  image:string;
}
const products:Product[] = [
  {id :1 ,description:'Premium Laptop',price:1200 ,image:'/laptop.jpg '},
  {id :2 ,description:'Smart Watch',price:1300,image:'/watch.jpg'},
  {id :3 ,description:'Gaming Mouse',price:1400,image:'/mouse.jpg'},
];
export default function App(){
  const [cart,setCart]=useState<Product[]>([]);
  const addToCart= (product:Product)=>{
  setCart([...cart,product]);
  };
  const removeFromCart = (index:number)=>{
    const updatedCart = cart.filter((_,i) => i !== index);
    setCart(updatedCart);
  }
 
  return(
    <div className="flex gap-10 min-h-screen">
     <div className="flex-[2] border p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <h2 className="text-xl font-bold mb-4">Products</h2>
      {products.map((item)=>(
        <div key={item.id} className="border p-4 rounded-lg shadow-sm bg-white">
          <img 
          src={item.image}
          alt={item.description}
          className="w-full h-48 object-cover rounded-md mb-4"
          />
        <p className="font-bold text-lg">{item.description}</p>
        <p className="text-blue-600 font-semibold">${item.price}</p>
        <button 
        onClick={()=>addToCart(item)}
        className="mt-3 w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition">
          Add to Cart
        </button>
        </div>
      ))}
      </div> 
      <div className="flex-[1] bg-gray-100 p-4 rounded">
        <h2 className="text-xl font-bold mb-4">Cart</h2>
        {cart.map((item,index)=>(
          <div key={index}className="flex justify-between bg-white p-2 rounded shadow-sm">
            <span>{item.description}</span>
            <span className="font-bold">${item.price}</span>
            <button 
            onClick={()=>removeFromCart(index)}
            className="text-red-500 hover:text-red-700 text-sm font-semibold">Remove</button>
            </div>
        ))}
        <hr className="my-4 border-gray-300"/>
        <div className="flex justify-between font-bold text-lg">
          <span>Total:</span>
          <span>${cart.reduce((total,item)=>total+item.price,0)}</span>
        </div>
      </div>
    </div>
  )
}