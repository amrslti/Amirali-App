import { useState } from "react";
import CartItem from "./CartItem"

function SummerySectiion({cartItem}){
    const subTotal = cartItem.reduce((sum , ithem)=>{
        return sum + ithem.price * ithem.quantity;
    } , 0);
    const[delivery , setDelivery]= useState(5)
    const total = subTotal + delivery
    return(
         <div className="bg-orange-300 h-140 p-4 rounded-tr-3xl rounded-br-3xl w-full min-w-0 "  >
           <div className=" py-5 px-4 font-bold text-4xl  border-b border-gray-600 ">
            Summary
           </div>
           <div className="flex justify-between p-4 font-bold">
            <div>{cartItem.length} ITHEM</div>
            <div>${subTotal}</div>
           </div>
           <div className="p-4 font-bold">SHIPPING</div>
           <div className="px-4 py-2">
            <select className="w-full bg-amber-50 border border-gray-600 h-10 outline-none pl-2"
            onChange={(e)=>  setDelivery(Number(e.target.value))}>
                <option value=""> Select shipping method</option>
                <option value="5">Standard-delivery-$5.00</option>
                <option value="50">High-protected-del-$50.00</option>
            </select>

           </div>
           <div className="px-4 py-8 pb-9 font-bold border-b border-gray-600">
            GIVE CODE
            <input type="text" placeholder="Enter your code" className="bg-amber-50 w-full h-8 my-3 px-2 outline-none" />
           </div>
           <div className="flex justify-between p-4 font-bold">
            <div>TOTAL PRICE</div>
            <div>${total}</div>
           </div>
           <div className=" flex justify-center items-center mt-5 p-4">
            <button className="bg-black text-white w-full h-8 cursor-pointer  rounded-3xl">
                Checkout
            </button>
           </div>
         </div>

    )
}
export default SummerySectiion
