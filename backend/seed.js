import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dns from 'node:dns';
import Product from './models/Product.js';
import User from './models/User.js';
dns.setServers(['8.8.8.8', '1.1.1.1']);
dotenv.config();
await mongoose.connect(process.env.MONGO_URI);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const database = JSON.parse(fs.readFileSync(path.join(__dirname, 'database.json'), 'utf8'));
const { products, admin } = database;
await Product.deleteMany({});
await Product.insertMany(products);
const email = admin.email;
await User.findOneAndUpdate(
  {email},
  {name:admin.name,email,password:await bcrypt.hash(admin.password,12),isAdmin:admin.isAdmin},
  {upsert:true,new:true}
);
console.log(`Seed complete. Admin: ${admin.email} / ${admin.password}`);
await mongoose.disconnect();
