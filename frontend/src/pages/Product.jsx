import { useEffect,useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api'; import { useStore } from '../store/StoreContext';
export default function Product(){
 const {id}=useParams(); const [p,setP]=useState(null); const [err,setErr]=useState(''); const {addToCart}=useStore();
 useEffect(()=>{api.get(`/products/${id}`).then(r=>setP(r.data)).catch(e=>setErr(e.response?.data?.message||'Product not found'));},[id]);
 if(err)return <main className="page notice">{err}</main>; if(!p)return <main className="page notice">Loading product…</main>;
 return <main className="page detail"><div className="detail-image"><img src={p.images?.[0]} alt={p.name}/></div><div className="detail-copy"><small className="eyebrow">{p.category} / {p.brand}</small><h1>{p.name}</h1><div className="rating"><span>★★★★★</span> {p.ratings} · {p.numOfReviews} reviews</div><div className="detail-price">₹{p.price.toLocaleString('en-IN')}</div><p>{p.description}</p><p className={p.stock?'stock':'out'}>{p.stock?`${p.stock} available`:'Currently unavailable'}</p><button className="primary-btn" disabled={!p.stock} onClick={()=>addToCart(p)}>Add to cart</button><div className="detail-points">✓ Secure checkout<br/>✓ Cash on Delivery available<br/>✓ Order tracking</div></div></main>
}
