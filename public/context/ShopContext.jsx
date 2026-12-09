
import React, {
  createContext,
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";
import { products } from "../assets/data";

export const ShopContext = createContext();

const getSavedCart = () => {
  try {
    const savedCart = JSON.parse(
      localStorage.getItem("cartItems") || "{}"
    );

    // Accept only the nested cart object structure
    return savedCart &&
      typeof savedCart === "object" &&
      !Array.isArray(savedCart)
      ? savedCart
      : {};
  } catch {
    return {};
  }
};

const ShopContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [cartItems, setCartItems] = useState(getSavedCart);

  const [billingToggle, setBillingToggle] = useState(true);
  const [shippingToggle, setShippingToggle] = useState(true);
  const [paymentToggle, setPaymentToggle] = useState(true);

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [billingInfo, setBillingInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [shippingInfo, setShippingInfo] = useState({
    address: "",
    city: "",
    zip: "",
  });

  const [order, setOrder] = useState(null);

  const currency = "$";

  // Save cart whenever cartItems changes
  useEffect(() => {
    localStorage.setItem(
      "cartItems",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Add product to cart
  const addToCart = (itemId, color, size) => {
    if (!itemId || !color || !size) {
      return false;
    }

    const productExists = products.some(
      (product) => String(product._id) === String(itemId)
    );

    if (!productExists) {
      return false;
    }

    setCartItems((previousCart) => {
      const updatedCart = { ...previousCart };

      if (!updatedCart[itemId]) {
        updatedCart[itemId] = {};
      }

      if (!updatedCart[itemId][color]) {
        updatedCart[itemId][color] = {};
      }

      updatedCart[itemId][color][size] =
        (updatedCart[itemId][color][size] || 0) + 1;

      return updatedCart;
    });

    return true;
  };

  // Get cart products
  const cartData = products.flatMap((product) => {
    const variants = cartItems[product._id];

    if (!variants) return [];

    return Object.entries(variants).flatMap(
      ([color, sizes]) =>
        Object.entries(sizes).map(([size, quantity]) => ({
          ...product,
          color,
          size,
          quantity,
        }))
    );
  }).filter((item) => item.quantity > 0);

  // Calculate cart amount
  const getCartAmount = () => {
    return cartData.reduce(
      (total, item) =>
        total + Number(item.price || 0) * item.quantity,
      0
    );
  };

  // Calculate cart count
  const getCartCount = () => {
    return cartData.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  // Update product quantity
  const updateQuantity = (itemId, color, size, quantity) => {
    setCartItems((previousCart) => {
      const updatedCart = { ...previousCart };

      if (!updatedCart[itemId]?.[color]?.[size]) {
        return previousCart;
      }

      if (quantity <= 0) {
        delete updatedCart[itemId][color][size];

        if (
          Object.keys(updatedCart[itemId][color]).length === 0
        ) {
          delete updatedCart[itemId][color];
        }

        if (Object.keys(updatedCart[itemId]).length === 0) {
          delete updatedCart[itemId];
        }
      } else {
        updatedCart[itemId][color][size] = quantity;
      }

      return updatedCart;
    });
  };

  // Price calculations
  const subtotal = getCartAmount();

  const delivery_charges =
    subtotal === 0 || subtotal >= 500 ? 0 : 10;

  const totalPrice = subtotal + delivery_charges;

  // Place order
  const placeOrder = () => {
    if (cartData.length === 0) {
      return {
        success: false,
        message: "Your shopping cart is empty!",
      };
    }

    if (
      !billingInfo.name.trim() ||
      !billingInfo.email.trim() ||
      !billingInfo.phone.trim()
    ) {
      return {
        success: false,
        message: "Please complete your billing information.",
      };
    }

    if (
      !shippingInfo.address.trim() ||
      !shippingInfo.city.trim() ||
      !shippingInfo.zip.trim()
    ) {
      return {
        success: false,
        message: "Please complete your shipping information.",
      };
    }

    const newOrder = {
      orderNumber: Math.floor(
        100000 + Math.random() * 900000
      ),

      paymentMethod:
        paymentMethod === "cod"
          ? "CASH ON DELIVERY"
          : "CARD",

      billingInformation: { ...billingInfo },
      shippingInformation: { ...shippingInfo },

      products: cartData.map((item) => ({ ...item })),

      subtotal,
      shippingFee: delivery_charges,
      totalPrice,

      orderDate: new Date().toISOString(),

      status:
        paymentMethod === "cod" ? "Pending" : "Paid",
    };

    setOrder(newOrder);

    // Clear cart only after successful order creation
    setCartItems({});

    return {
      success: true,
      message: "Your order has been placed successfully!",
      order: newOrder,
    };
  };

  const value = {
    navigate,
    products,

    search,
    setSearch,

    currency,

    cartItems,
    setCartItems,
    cartData,

    addToCart,
    updateQuantity,
    getCartAmount,
    getCartCount,

    subtotal,
    delivery_charges,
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

    placeOrder,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
export { ShopContextProvider };
