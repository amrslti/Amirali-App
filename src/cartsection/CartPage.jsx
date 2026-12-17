import CartSection from "./Cartsection"
import SummerySectiion from "./SummerySection"
import { useState , useEffect } from "react";

function CartPage() {
    const initialCartItem = [

    {
        id:1,
        name:"Shirt",
        description: "Cotton T-shirt",
        price:55,
        image:"/black shirt.jpg",
        quantity:1,
        maxQuantity:10

    },
    {
        id:2,
        name:"Shirt",
        description: "Cotton T-shirt",
        price:58,
        image:"/white shirt.jpg",
        quantity:1,
        maxQuantity:8


    },
    {
         id:3,
        name:"Shirt",
        description: "Cotton T-shirt",
        price:60,
        image:"/blue shirt.jpg",
        quantity:1,
        maxQuantity:9

    }

    ];
    const [cartItem , setCartItem]= useState((initialCartItem)=>{
        const savedCart = localStorage.getItem("cartItem")
        return savedCart ? JSON.parse(savedCart):[
   
        ]
    });

    useEffect(()=>{
        localStorage.setItem("cartItem" , JSON.stringify(cartItem))
    })
    const increaseQuantity = (id) =>{
        setCartItem((pervItems) => {
            return pervItems.map((item) => {
                if (item.id === id){
                    if(item.quantity >= item. maxQuantity){
                        
                        return item;
                    }
                    return{
                        ...item,
                        quantity:item.quantity + 1
                    };
                }
                return item;
            })
        })

    }
    const decreaseQuantity = (id) =>{
        setCartItem((pervItems)=>{
            return pervItems.map((item) => {
                if (item.id === id){
                           if (item.quantity <= 1){
                    return item
                }
                    return{
                        ...item,
                        quantity:item.quantity - 1
                    };
                }
         
                return item
            })
        })
    }
    const removeItem = (id)=>{
        setCartItem((pervItems)=>{
            return pervItems.filter((item)=>item.id !== id)
        })
    }
    const resetCart = ()=>{
        setCartItem([...initialCartItem]);
    };    
    
    return (
        <div className=" h-140  grid grid-cols-1 lg:grid-cols-4   my-10 mx-10  rounded-3xl shadow-xl shadow-gray-600">
            <CartSection cartItem={cartItem}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
            removeItem = {removeItem}
            resetCart = {resetCart}/>
            <SummerySectiion  cartItem= {cartItem}/>




        </div>


    )
}
export default CartPage