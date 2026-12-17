import CartItem from "./CartItem"

function CartSection({ cartItem, increaseQuantity, decreaseQuantity,removeItem , resetCart}) {
    return (

        <div className="bg-white-500 h-140 lg:col-span-3   " >
            <div className="flex justify-between items-center">
                <h1 className="p-4 text-4xl font-bold">Shopping Cart</h1>
                <h2 className="mr-4">{cartItem.length} Items</h2>
            </div>
            <div className="flex flex-col gap-0">
                {cartItem.map((item) => (
                    <CartItem key={cartItem.id} product={item}
                        increaseQuantity={increaseQuantity}
                        decreaseQuantity={decreaseQuantity}
                        removeItem = {removeItem} />


                ))}


            </div>
            <div className="mt-15 pl-6" >
                <button onClick={resetCart} className="bg-black text-amber-50 w-50 h-10 cursor-pointer rounded-3xl">
                  &larr;  Back to shop
                </button>
            </div>

        </div>
    )
}
export default CartSection