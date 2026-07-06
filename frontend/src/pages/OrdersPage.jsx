import { Search, Trash2 } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { api } from '../api/api'
import cheeseBurger from "../assets/classic-cheeseburger.png"
import { useCart } from '../context/cartContext';
import { useNavigate } from 'react-router-dom';

function OrdersPage() {
    const [products, setProducts] = useState([]);
    const { cartItems, addToCart, addQuantity, deductQuantity, clearCart, subtotal, serviceFee, total} = useCart();
    const navigate = useNavigate();
   
    const loadProducts = async () => {
        try {
            const res = await api.get("/product/list");
            
            console.log(res);
            setProducts(res.data);            
        } catch (error) {
            
        }
    }

    useEffect(() => {
        loadProducts();
    }, [])

    return (
        <div className='h-full flex p-10 gap-5'>
            <div className='w-[80%] flex flex-col px-2 gap-5'>
                <div className='flex items-center justify-between'>
                    <h2 className='text-3xl font-bold'>Menu <span className='font-light'>Category</span></h2>

                    <div className='flex items-center gap-2'>
                        <Search strokeWidth={1}/>
                        <input className='text-xs' type="text" name="" id="" placeholder='Search for food, coffee, etc.'/>
                    </div>
                </div>
                <div className='flex flex-col gap-5'>
                    <h3 className='text-xl font-bold'>Choose <span className='font-thin'>Order</span></h3>
                    <div className='flex gap-2 flex-wrap'>
                        {products?.map(product => (
                            <div className='bg-[#F9F5E5] rounded-md p-[1rem] flex flex-col items-center gap-1'>
                                <div className='h-15 rounded-md overflow-hidden '>
                                    <img className='h-full w-full' src={product.imageUrl} alt="" />
                                </div>
                                <p className='font-medium'>{product.productName}</p>
                                <p className='font-thin mb-2'>${product.price}</p>
                                <button className={`${cartItems.some(item => item.productName === product.productName) ? "hidden" : "" } bg-white self-stretch py-2 rounded-full text-sm`} onClick={() => addToCart(product)}>Add To Cart</button>
                                <div className={`${cartItems.some(item => item.productName === product.productName) ? "" : "hidden" }  bg-white px-5 py-2 rounded-full self-stretch flex items-center justify-between`}>
                                    <button onClick={() => deductQuantity(product)}>-</button>
                                    <p>{cartItems.find((cartProduct) => cartProduct.productName === product.productName)?.quantity}</p>
                                    <button onClick={() => addQuantity(product)}>+</button>
                                </div>
                            </div> 
                        ))}
                    </div>
                </div>
            </div>
            <div className='w-[20%] flex flex-col gap-5'>
                <div className='flex items-center justify-between'>
                    <h3 className='text-2xl font-bold'>Order <span className='font-thin text-lg'>Menu</span></h3>
                    <button onClick={clearCart}><Trash2 color='#DC143C' /></button>
                </div>
                <div className='flex flex-col'>
                    {cartItems?.map((item) => (
                        <div className='flex items-center gap-2'>
                            <div className='w-10 rounded-md overflow-hidden'>
                                <img className='h-full w-auto' src={item.imageUrl} alt="" />
                            </div>
                            <div className='flex-1 text-xs flex flex-col'>
                                <p>{item.productName}</p>
                                <p className='text-black/50'>${item.price * item.quantity}</p>
                            </div>
                            <p>x{item.quantity}</p>
                        </div> 
                    ))}
                </div>
                <div>
                    <div className='flex items-center justify-between text-black/50'>
                        <p>Sub Total</p>
                        <p>${subtotal.toFixed(2)}</p>
                    </div>
                    <div className='flex items-center justify-between text-black/50'>
                        <p>Service fee (2%)</p>
                        <p>${serviceFee.toFixed(2)}</p>
                    </div>
                </div>
                <button className={`bg-black text-white py-2 ${cartItems.length === 0 ? "opacity-50" : ""}`} disabled={cartItems.length === 0 ? true : false} onClick={() => navigate("/checkout")}>Checkout <span>${total.toFixed(2)}</span></button>
            </div>
        </div>
    )
}

export default OrdersPage