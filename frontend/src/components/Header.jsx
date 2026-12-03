import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, MapPin, Heart, User } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../store/StoreContext';
export default function Header(){
 const [q,setQ]=useState(''); const nav=useNavigate(); const {user,logout,cartCount}=useStore();
 const submit=e=>{e.preventDefault();nav(`/?keyword=${encodeURIComponent(q)}`)};
 return <>
 <header className="topbar">
  <Link className="logo" to="/">shopzon<span>.</span><small>in</small></Link>
  <div className="deliver"><MapPin size={17}/><div><small>Deliver to</small><b>India</b></div></div>
  <form className="search" onSubmit={submit}><select aria-label="Search category"><option>All</option></select><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search Shopzon.in"/><button aria-label="Search"><Search/></button></form>
  <div className="head-links"><Link to="/wishlist"><Heart size={18}/><span>Wishlist</span></Link><Link to={user?'/orders':'/login'}><User size={18}/><span>{user?user.name.split(' ')[0]:'Sign in'}</span></Link><Link className="cart-link" to="/cart"><ShoppingCart/><b>{cartCount}</b><span>Cart</span></Link></div>
 </header>
 <nav className="subnav"><Link to="/">☰ All</Link><Link to="/?category=Electronics">Electronics</Link><Link to="/?category=Fashion">Fashion</Link><Link to="/?category=Home">Home & Kitchen</Link><Link to="/orders">Your Orders</Link>{user?.isAdmin&&<Link to="/admin">Admin</Link>}{user&&<button onClick={logout}>Sign out</button>}</nav>
 </>;
}
