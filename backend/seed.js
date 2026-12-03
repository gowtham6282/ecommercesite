import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import Product from './models/Product.js';
import User from './models/User.js';
dotenv.config();
await mongoose.connect(process.env.MONGO_URI);
const products = [
 {name:'EchoTune Wireless Headphones',description:'Immersive sound, soft ear cushions and up to 40 hours of battery life.',price:2499,category:'Electronics',brand:'EchoTune',stock:25,ratings:4.5,numOfReviews:128,featured:true,images:['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900']},
 {name:'SmartFit Active Watch',description:'Track your activity, heart rate and daily goals with a bright display.',price:3299,category:'Electronics',brand:'SmartFit',stock:18,ratings:4.2,numOfReviews:86,featured:true,images:['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900']},
 {name:'Everyday Travel Backpack',description:'A durable everyday backpack with padded laptop storage.',price:1599,category:'Fashion',brand:'UrbanTrail',stock:40,ratings:4.4,numOfReviews:54,featured:true,images:['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900']},
 {name:'Minimal Ceramic Coffee Set',description:'A clean, modern ceramic mug set for your morning coffee.',price:899,category:'Home',brand:'Casa',stock:32,ratings:4.1,numOfReviews:31,images:['https://images.unsplash.com/photo-1514228742587-6b1558f36347?w=900']},
 {name:'Mechanical Keyboard',description:'Tactile keys and a compact layout for work and play.',price:2799,category:'Electronics',brand:'KeyCraft',stock:14,ratings:4.6,numOfReviews:102,images:['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900']},
 {name:'Classic Running Shoes',description:'Lightweight everyday trainers with a cushioned sole.',price:2199,category:'Fashion',brand:'Stride',stock:21,ratings:4.3,numOfReviews:77,images:['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900']},
 {name:'Desk Lamp',description:'Adjustable warm LED lighting for focused desk work.',price:1199,category:'Home',brand:'Luma',stock:28,ratings:4.0,numOfReviews:22,images:['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900']},
 {name:'Portable Bluetooth Speaker',description:'Compact speaker with rich sound for indoor and outdoor use.',price:1899,category:'Electronics',brand:'SoundGo',stock:16,ratings:4.4,numOfReviews:63,images:['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900']}
];
await Product.deleteMany({});
await Product.insertMany(products);
const email = 'admin@example.com';
await User.findOneAndUpdate({email},{name:'Store Admin',email,password:await bcrypt.hash('Admin123!',12),isAdmin:true},{upsert:true,new:true});
console.log('Seed complete. Admin: admin@example.com / Admin123!');
await mongoose.disconnect();
