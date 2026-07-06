import { createContext, useContext, useEffect, useState } from "react";


const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("my_cart");

        return savedCart ? JSON.parse(savedCart) : [];
    });
    const subtotal = cartItems.reduce((accum, product) => accum + (product.price * product.quantity), 0);
    const serviceFee = (subtotal * 0.02);
    const total = (subtotal + serviceFee);

    useEffect(() => {
        localStorage.setItem("my_cart", JSON.stringify(cartItems));
    }, [cartItems]);



    const addToCart = (product) => {
        const hasProduct = cartItems.some(item => item.productName === product.productName);
        if (hasProduct) {
            return;
        }

        setCartItems((prev) => [...prev, {
            productName: product.productName,
            price: product.price,
            quantity: 1,
            imageUrl: product.imageUrl
        }]);

        console.log(cartItems);
    }

    const deductQuantity = (product) => {
        const hasProduct = cartItems.some(item => item.productName === product.productName);
        if (!hasProduct) {
            return;
        }

        setCartItems((prev) =>  {
            const updatedCart = prev.map((cartProduct) =>
                cartProduct.productName === product.productName ? {...cartProduct, quantity: cartProduct.quantity - 1 } : cartProduct
            );

            return updatedCart.filter((cartProduct) => cartProduct.quantity > 0);
        });
    }

    const addQuantity = (product) => {
        const hasProduct = cartItems.some(item => item.productName === product.productName);
        if (!hasProduct) {
            return;
        }
        
        setCartItems((prev) =>  prev.map((cartProduct) =>
            cartProduct.productName === product.productName ? {...cartProduct, quantity: cartProduct.quantity + 1 } : cartProduct 
        ));
    }

    const clearCart = () => setCartItems([]);

    const deleteItem = (product) => {
        setCartItems((prev) => prev.filter(item => item.productName !== product.productName));
    }

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            addQuantity,
            deductQuantity,
            clearCart,
            deleteItem,
            subtotal,
            serviceFee,
            total
        }}>
            {children}
        </CartContext.Provider>
    );
};


export const useCart = () => useContext(CartContext);