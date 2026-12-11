import Order from '../models/Order.js';
import Product from '../models/Product.js';
import mongoose from 'mongoose';
export const createOrder = async (req, res) => {
  const { items, shippingAddress, paymentMethod } = req.body;
  if (!items?.length || !shippingAddress?.fullName || !shippingAddress?.phone || !shippingAddress?.address || !shippingAddress?.city || !shippingAddress?.postalCode)
    return res.status(400).json({ message: 'Complete shipping details and cart items are required' });
  let totalPrice = 0; const verifiedItems = [];
  for (const item of items) {
    if (!mongoose.isValidObjectId(item.product)) return res.status(400).json({ message: 'A product in your cart has an invalid ID' });
    const product = await Product.findById(item.product);
    if (!product) return res.status(400).json({ message: 'A product in your cart no longer exists' });
    const quantity = Math.max(1, Number(item.quantity) || 1);
    if (product.stock < quantity) return res.status(400).json({ message: `${product.name} does not have enough stock` });
    totalPrice += product.price * quantity;
    verifiedItems.push({ product: product._id, name: product.name, image: product.images[0] || '', price: product.price, quantity });
  }
  for (const item of verifiedItems) await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
  const order = await Order.create({ user: req.user._id, items: verifiedItems, shippingAddress, paymentMethod: paymentMethod || 'Cash on Delivery', totalPrice });
  res.status(201).json(order);
};
export const myOrders = async (req, res) => res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
export const allOrders = async (req, res) => res.json(await Order.find().populate('user', 'name email').sort({ createdAt: -1 }));
export const updateOrder = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid order ID' });
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
};
