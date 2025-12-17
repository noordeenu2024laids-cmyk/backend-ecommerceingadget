const express = require('express')
const Order = require('../models/Order')
const { auth, adminAuth } = require('../middleware/auth')

const router = express.Router()

// Create order
router.post('/', auth, async (req, res) => {
  try {
    const orderId = 'ORD' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase()
    
    const order = new Order({
      ...req.body,
      orderId,
      user: req.user._id
    })
    
    await order.save()
    await order.populate('items.product')
    
    res.status(201).json(order)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Get user orders
router.get('/my-orders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product')
      .sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Get all orders (Admin only)
router.get('/', adminAuth, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('items.product')
      .sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Update order status (Admin only)
router.put('/:id/status', adminAuth, async (req, res) => {
  try {
    const { status } = req.body
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('user', 'name email').populate('items.product')
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }
    
    res.json(order)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router