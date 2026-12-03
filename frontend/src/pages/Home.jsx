import { useEffect,useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api';
import ProductCard from '../components/ProductCard';
export default function Home(){
 const [params]=useSearchParams(); const [products,setProducts]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState('');
 const keyword=params.get('keyword')||''; const category=params.get('category')||'All';
 useEffect(()=>{setLoading(true);api.get('/products',{params:{keyword,category}}).then(r=>setProducts(r.data)).catch(()=>setError('Could not load products. Make sure the backend and MongoDB are running.')).finally(()=>setLoading(false));},[keyword,category]);
 return <main className="page home">
  <section className="hero"><div><span className="eyebrow">THE EVERYDAY STORE</span><h1>Find your next<br/><em>favourite thing.</em></h1><p>Good finds. Great prices. Delivered to your door.</p><a className="hero-cta" href="#products">Explore products <span>→</span></a></div><div className="hero-art"><div className="hero-circle"></div><img src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=900" alt="Shopping collection"/></div><div className="hero-note">CURATED FOR EVERYDAY LIVING <b>01 / 04</b></div></section>
  <div className="trust-row"><span>✓ Secure checkout</span><span>↗ Carefully selected products</span><span>◎ Customer-first support</span><span>▱ Easy order tracking</span></div>
  <section id="products" className="products-section"><div className="section-heading"><div><small className="eyebrow">THE SHOP</small><h2>{keyword?`Results for “${keyword}”`:category==='All'?'Discover something good':category}</h2></div><span>{products.length} products</span></div>
  {loading?<p className="notice">Loading products…</p>:error?<p className="notice error">{error}</p>:products.length?<div className="product-grid">{products.map(p=><ProductCard key={p._id} product={p}/>)}</div>:<p className="notice">No products found. Try another search.</p>}</section>
 </main>
}
