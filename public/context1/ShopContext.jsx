
import React, { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../assets/data';

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {

  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [cartItems, setCartItems] = useState({});

  const [billingToggle, setBillingToggle] = useState(true);
  const [shippingToggle, setShippingToggle] = useState(true);
  const [paymentToggle, setPaymentToggle] = useState(true);

  const [paymentMethod, setPaymentMethod] = useState('cod');

  const [billingInfo, setBillingInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [shippingInfo, setShippingInfo] = useState({
    address: '',
    city: '',
    zip: ''
  });

  const [order, setOrder] = useState(null);

  const currency = '$';

  // Calculate cart amount
  const getCartAmount = () => {

    let totalAmount = 0;

    for (const itemId in cartItems) {

      const itemInfo = products.find(
        product => product._id === itemId
      );

      if (!itemInfo) continue;

      for (const color in cartItems[itemId]) {

        for (const size in cartItems[itemId][color]) {

          const quantity = cartItems[itemId][color][size];

          totalAmount += Number(itemInfo.price) * quantity;
        }
      }
    }

    return totalAmount;
  };

  // Cart products
  const cartData = products.flatMap(product => {

    const variants = cartItems[product._id];

    if (!variants) return [];

    return Object.entries(variants).flatMap(([color, sizes]) => {

      return Object.entries(sizes).map(([size, quantity]) => ({
        ...product,
        color,
        size,
        quantity
      }));

    }).filter(item => item.quantity > 0);

  });

  // Subtotal
  const subtotal = getCartAmount();

  // Free shipping over $500
  const delivery_charges =
    subtotal === 0 || subtotal >= 500 ? 0 : 10;

  // Total price
  const totalPrice = subtotal + delivery_charges;

  // Add to cart
  const addToCart = (itemId, color, size) => {

    if (!color || !size) {
      return false;
    }

    const updatedCart = { ...cartItems };

    if (!updatedCart[itemId]) {
      updatedCart[itemId] = {};
    }

    if (!updatedCart[itemId][color]) {
      updatedCart[itemId][color] = {};
    }

    updatedCart[itemId][color][size] =
      (updatedCart[itemId][color][size] || 0) + 1;

    setCartItems(updatedCart);

    return true;
  };

  // Cart count
  const getCartCount = () => {

    let totalCount = 0;

    for (const itemId in cartItems) {

      for (const color in cartItems[itemId]) {

        for (const size in cartItems[itemId][color]) {

          totalCount += cartItems[itemId][color][size];
        }
      }
    }

    return totalCount;
  };

  // Update quantity
  const updateQuantity = (itemId, color, size, quantity) => {

    const updatedCart = { ...cartItems };

    if (!updatedCart[itemId]?.[color]?.[size]) return;

    if (quantity <= 0) {

      delete updatedCart[itemId][color][size];

      if (Object.keys(updatedCart[itemId][color]).length === 0) {
        delete updatedCart[itemId][color];
      }

      if (Object.keys(updatedCart[itemId]).length === 0) {
        delete updatedCart[itemId];
      }

    } else {

      updatedCart[itemId][color][size] = quantity;
    }

    setCartItems(updatedCart);
  };

  // Place order
  const placeOrder = () => {

    if (cartData.length === 0) {

      return {
        success: false,
        message: 'Your shopping cart is empty!'
      };
    }

    const newOrder = {

      orderNumber: Math.floor(
        100000 + Math.random() * 900000
      ),

      paymentMethod: paymentMethod === 'cod'
        ? 'CASH ON DELIVERY'
        : 'CARD',

      billingInformation: { ...billingInfo },

      shippingInformation: { ...shippingInfo },

      products: [...cartData],

      subtotal: subtotal,

      shippingFee: delivery_charges,

      totalPrice: totalPrice,

      orderDate: new Date().toISOString(),

      status: 'Pending'
    };

    setOrder(newOrder);

    // Clear cart after successful order
    setCartItems({});

    return {
      success: true,
      message: 'Your order has been placed successfully!'
    };
  };

  // Context values
  const value = {

    navigate,

    products,

    search,
    setSearch,

    currency,

    delivery_charges,

    cartItems,
    setCartItems,

    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,

    cartData,
    subtotal,
    totalPrice,

    billingToggle,
    setBillingToggle,

    shippingToggle,
    setShippingToggle,

    paymentToggle,
    setPaymentToggle,

    billingInfo,
    setBillingInfo,

    shippingInfo,
    setShippingInfo,

    paymentMethod,
    setPaymentMethod,

    order,
    setOrder,

    placeOrder
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
