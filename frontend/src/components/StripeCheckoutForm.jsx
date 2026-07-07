import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'
import React, { useState } from 'react'

function StripeCheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async(e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/checkout`
        },
    });

    if (error) {
      setLoading(false);
      setErrorMessage(error.message);
    }
  }
  return (
    <form onSubmit={handleSubmit}>
        <PaymentElement />
        {errorMessage  && <div className="text-red-500 text-sm mt-2">{errorMessage}</div>}
        <button type='submit' disabled={!stripe || loading} >
          {loading ? "Processing" : "Submit Payment"}
          </button>
    </form>
  )
}

export default StripeCheckoutForm