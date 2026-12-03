import { Routes,Route,Link } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home'; import Product from './pages/Product'; import Auth from './pages/Auth';
import Cart from './pages/Cart'; import Checkout from './pages/Checkout'; import Orders from './pages/Orders';
import Wishlist from './pages/Wishlist'; import Admin from './pages/Admin';
import { useStore } from './store/StoreContext';
function Guard({children,admin=false}){const {user}=useStore();if(!user)return <Auth/>;if(admin&&!user.isAdmin)return <main className="page notice">You need an administrator account to access this page.</main>;return children;}
export default function App(){return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/product/:id" element={<Product/>}/><Route path="/login" element={<Auth/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Guard><Checkout/></Guard>}/><Route path="/orders" element={<Guard><Orders/></Guard>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="/admin" element={<Guard admin><Admin/></Guard>}/><Route path="*" element={<main className="page empty"><h2>Page not found</h2><a href="/">Back to home</a></main>}/></Routes><footer><Link to="/">shopzon.</Link><span>Thoughtful finds for everyday life.</span><small>Demo e-commerce project · Not affiliated with Amazon</small></footer></>}
