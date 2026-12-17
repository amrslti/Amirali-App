function CartItem({product , increaseQuantity , decreaseQuantity , removeItem}) {
    return (
        <div className="flex flex-col justify-between h-30 p-6">
            <div className="flex items-center justify-between border-y border-gray-400 ">
                <div className="flex items-center py-5">
                    <div>
                        <img src={product.image} className="w-20 h-20 object-cover" />
                    </div>
                    <div className="ml-4">
                        <div className="text-gray-600 font-bold">{product.name}</div>
                        <div className="font-bold">{product.description}</div>
                    </div>
                </div>



                <div className="flex items-center gap-3">
                    <button onClick={()=> decreaseQuantity(product.id)} className="cursor-pointer">-</button>
                    <span className="border border-gray-600   px-4">{product.quantity}</span>
                    <button onClick={()=> increaseQuantity(product.id)} className="cursor-pointer">+</button>
                </div>
                <div>
                    <h1 className="text-xl font-bold">${product.price.toFixed(2)}</h1>
                </div>
                <div className="text-gray-600">
                    <button onClick={()=> removeItem(product.id) }>x</button>
                </div>
            </div>



           
        </div>


    )
}
export default CartItem