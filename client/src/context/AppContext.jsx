import React, { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";
import axios from "axios";
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
axios.defaults.withCredentials = true;


// Create context
export const AppContext = createContext();

// Provider
export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY || "₹";
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [showuserLogin, setShowuserLogin] = useState(false);
  const [product, setproduct] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setsearchQuery] = useState("");


  // Fetch Seller Status

  const fetchSeller = async () => {
    try {
      const {data} = await axios.get('/api/seller/is-auth');
      if (data.success){
        setIsSeller(true);
      }else{
        setIsSeller (false);
      }

    } catch (error) {
      setIsSeller(false);
      console.log("Error in fetching seller status", error);
    }
  }

  // Fetch user status, user data and cart items
  const fetchUser = async () => {
    try {
      const {data} = await axios.get('/api/user/is-auth');
      if (data.success){
        setUser(data.user);
        setCartItems(data.user.cartItems)
      }
    } catch (error) {
      setUser (null);
      console.log("Error in fetching user data", error);
    }
  }


  
  // Fetch All Products
  const fetchProducts = async () => {
    try {
      const {data} = await axios.get('/api/product/list');
      if (data.success){
        setproduct(data.products);
      }else{
      toast.error("Error fetching products");
      }
    } catch (error) {
      toast.error("Error fetching products");
    }
  };

  // Add to cart
  const addToCart = (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }
    setCartItems(cartData);
    toast.success("Item added to cart");
  };

  // Update cart
  const updateCart = (itemId, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId] = quantity;
    setCartItems(cartData);
    toast.success("Cart updated");
  };

  // Remove from cart
  const removeFromCart = (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
    }
    toast.success("Item removed from cart");
    setCartItems(cartData);
  };

  // Get cart item count
  const getCartCount = () => {
   let totalCount = 0;
   for (const item in cartItems) {
      totalCount += cartItems[item]; 
    }
    return totalCount;
}
// get cart total amount
const getCartAmount = () => {
  let totalAmount = 0;
  for (const items in cartItems) {
    let itemInfo = product.find((product) => product._id === items);
    if (cartItems[items]>0 ){
      totalAmount += cartItems[items] * itemInfo.offerPrice;
    }
  }
  return Math.floor(totalAmount*100)/100;
}


  useEffect(() => {
    fetchUser();
    fetchSeller();
    fetchProducts();
  }, []);

  // Update cart items in database whenever cartItems change
  useEffect(()=>{
    const updatecart = async()=>{
      try {
        const {data} = await axios.post('/api/cart/update', {cartItems});
        if (!data.success){
          toast.error(data.message);
        }
      } catch (error) {
        toast.error("Error updating cart");
      }
    }
    if (user){
      updatecart();
    }

  },[cartItems]);

  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    showuserLogin,
    setShowuserLogin,
    product,
    setproduct,
    currency,
    addToCart,
    cartItems,
    setCartItems,
    updateCart,
    removeFromCart,
    searchQuery,
    setsearchQuery,
    getCartAmount,
    getCartCount,
    axios,
    fetchProducts,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Hook to use context
export const useAppContext = () => useContext(AppContext);
