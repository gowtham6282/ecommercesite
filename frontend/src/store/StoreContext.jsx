import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api';
const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);
export function StoreProvider({ children }) {
  const [user,setUser] = useState(() => JSON.parse(localStorage.getItem('shopzon_user') || 'null'));
  const [cart,setCart] = useState(() => JSON.parse(localStorage.getItem('shopzon_cart') || '[]'));
  const [wishlist,setWishlist] = useState(() => JSON.parse(localStorage.getItem('shopzon_wishlist') || '[]'));
  useEffect(() => localStorage.setItem('shopzon_cart',JSON.stringify(cart)),[cart]);
  useEffect(() => localStorage.setItem('shopzon_wishlist',JSON.stringify(wishlist)),[wishlist]);
  const login = data => { localStorage.setItem('shopzon_token',data.token); localStorage.setItem('shopzon_user',JSON.stringify(data.user)); setUser(data.user); };
  const logout = () => { localStorage.removeItem('shopzon_token'); localStorage.removeItem('shopzon_user'); setUser(null); };
  const addToCart = product => setCart(old => {
    const found=old.find(x=>x._id===product._id);
    return found ? old.map(x=>x._id===product._id?{...x,quantity:Math.min(x.quantity+1,product.stock)}:x) : [...old,{...product,quantity:1}];
  });
  const changeQty = (id,quantity) => setCart(old=>old.map(x=>x._id===id?{...x,quantity:Math.max(1,Math.min(Number(quantity),x.stock))}:x));
  const removeFromCart = id => setCart(old=>old.filter(x=>x._id!==id));
  const toggleWishlist = product => setWishlist(old=>old.some(x=>x._id===product._id)?old.filter(x=>x._id!==product._id):[...old,product]);
  const value=useMemo(()=>({user,login,logout,cart,setCart,addToCart,changeQty,removeFromCart,wishlist,toggleWishlist,cartCount:cart.reduce((s,x)=>s+x.quantity,0),cartTotal:cart.reduce((s,x)=>s+x.price*x.quantity,0)}),[user,cart,wishlist]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
