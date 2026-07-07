import { CreditCard } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useCart } from '../context/cartContext'
import { useNavigate } from 'react-router-dom';
import { api } from '../api/api';
import { loadStripe } from '@stripe/stripe-js';
import StripeCheckoutForm from '../components/StripeCheckoutForm';
import { CheckoutElementsProvider } from '@stripe/react-stripe-js/checkout';
import { Elements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
function PaymentPage() {
  const { cartItems, subtotal, serviceFee, total, deleteItem } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [selectPaymentError, setSelectPaymentError] = useState(false);
  const [secretKey, setSecretKey] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);






  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);

    const clientSecret = urlParams.get('payment_intent_client_secret');

    const paypalToken = urlParams.get('token');
    const paypalStatus = urlParams.get('status');

    if (clientSecret) {
        stripePromise.then((stripe) => {
            stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
                if (paymentIntent.status === 'succeeded') {
                    setPaymentStatus('success');
                } else {
                    setPaymentStatus('failed');
                }
            })
        })
    } else if (paypalToken || paypalStatus === 'success') {
        setPaymentStatus('success');
    } else if (paypalStatus === 'cancel' || paypalStatus === 'fail') {
        setPaymentStatus("failed");
    } 





  })

  const checkOut = async () => {
    if (paymentMethod === null) {
        setSelectPaymentError(true);
        return;
    }

    if (cartItems.length === 0) {
        return;
    }


    try {
        const res = await api.post("/checkout", {
            paymentMethod: paymentMethod,
            items: cartItems.map(({ productName, quantity}) => ({productName, quantity}))
        });
        console.log(res);
        setSecretKey(res.data.paymentToken);
        
    } catch (error) {
        console.log(error);
    }

  }




  useEffect(() => {
    if (!selectPaymentError) return;

    const timer = setTimeout(() => {
        setSelectPaymentError(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, [selectPaymentError])

  if (paymentMethod == "Stripe" && secretKey != null) {
        return ( 
            <Elements stripe={stripePromise} options={{ clientSecret: secretKey }}>
                <StripeCheckoutForm />
            </Elements>
        );
  }

  return (
    <div className='h-full flex p-10 gap-5 bg-[#D3D3D3]/20 items-center'>
        {paymentStatus === null && (
            <div className='w-[50%] bg-white p-[1.5rem] rounded-2xl shadow'>
                <div className='mb-5'>
                    <h3 className='font-bold text-xl'>Payment Method</h3>
                    <p>Pick a payment method to checkout.</p>
                </div>
                <form className='mb-5'>
                    <div className='flex items-center rounded-lg border-2 border-black/10 justify-between p-[1.5rem] mb-5' onClick={() => setPaymentMethod("Paypal")}>
                        <div className='flex items-center gap-2'>
                        <div className='bg-black p-[1rem] rounded-full'>
                            <CreditCard color='#FFFFFF' />
                        </div>
                        <div>
                            <h3 className='font-bold text-xl'>Paypal</h3>
                            <p>Login with your paypal</p>
                        </div>
                        </div>
                        <input className='h-5' type="radio" name="payment"  value="Paypal" checked={paymentMethod === "Paypal"} />
                    </div>
                    <div className='flex items-center rounded-lg border-2 border-black/10 justify-between p-[1.5rem]' onClick={() => setPaymentMethod("Stripe")}>
                        <div className='flex items-center gap-2'>
                        <div className='bg-black p-[1rem] rounded-full'>
                            <CreditCard color='#FFFFFF' />
                        </div>
                        <div>
                            <h3 className='font-bold text-xl'>Stripe</h3>
                            <p>Continue with stripe</p>
                        </div>
                        </div>
                        <input className='h-5' type="radio" name="payment" value="Stripe" checked={paymentMethod === "Stripe"} />
                    </div>
                </form>
                <div className='flex items-center justify-between'>
                <button className='py-1 px-5 border-1 rounded-md border-black/20 text-lg' onClick={() => navigate("/")}>Back to Menu</button>
            
                </div>
            </div>
        )}
         {paymentStatus !== null && ( 
            <div className='w-[50%] bg-white p-[1.5rem] rounded-2xl shadow'>
                <p>{paymentStatus === "success" ? "Payment went through." : "Payment failed."}</p>
                <button className='py-1 px-5 border-1 rounded-md border-black/20 text-lg' onClick={() => navigate("/")}>Back to Menu</button>
            </div>
         )}
        <div className='w-[50%] bg-white p-[1.5rem] rounded-2xl shadow flex flex-col gap-5'>
              <div>
                <h3>Order Summary</h3>
              </div>
               <div className='flex flex-col mb-5'>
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
                            <button className={`${paymentStatus !== null ? "hidden" : ""}`} onClick={() => deleteItem(item)}>Delete</button>
                        </div> 
                    ))}
                </div>
                 <div>
                    <h3>Order Total</h3>
                    <div className='flex items-center justify-between text-black/50'>
                        <p>Sub Total</p>
                        <p>${subtotal.toFixed(2)}</p>
                    </div>
                    <div className='flex items-center justify-between text-black/50'>
                        <p>Service fee (2%)</p>
                        <p>${serviceFee.toFixed(2)}</p>
                    </div>
                </div>
                <button className={` ${paymentStatus !== null ? "hidden" : ""} py-1 px-5 border-1 rounded-md bg-black text-lg text-white ${cartItems.length === 0 ? "opacity-50" : ""}`} disabled={cartItems.length === 0 ? true : false} onClick={checkOut} >Order Now</button>
        </div>
    </div>
  )
}

export default PaymentPage