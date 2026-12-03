import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { useStore } from '../store/StoreContext';
export default function ProductCard({product}){
 const {addToCart,wishlist,toggleWishlist}=useStore();
 const saved=wishlist.some(x=>x._id===product._id);
 return <article className="product-card">
  <button className={`wish ${saved?'saved':''}`} onClick={()=>toggleWishlist(product)} aria-label="Toggle wishlist"><Heart size={19} fill={saved?'currentColor':'none'}/></button>
  <Link to={`/product/${product._id}`} className="product-image"><img src={product.images?.[0]||'https://placehold.co/600x500?text=Product'} alt={product.name}/></Link>
  <div className="product-info"><small className="muted">{product.brand} · {product.category}</small><Link to={`/product/${product._id}`} className="product-name">{product.name}</Link><div className="rating"><span>★★★★★</span> <small>{product.numOfReviews||0} reviews</small></div><div className="price"><sup>₹</sup>{product.price.toLocaleString('en-IN')}</div><small className={product.stock>0?'stock':'out'}>{product.stock>0?'In stock':'Out of stock'}</small><button className="add-btn" disabled={!product.stock} onClick={()=>addToCart(product)}>Add to cart</button></div>
 </article>
}
