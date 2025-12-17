const express = require('express')
const { body, validationResult } = require('express-validator')
const Contact = require('../models/Contact')

const router = express.Router()

// Submit contact form
router.post('/', [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('phone').optional().isMobilePhone().withMessage('Please provide a valid phone number'),
  body('subject').trim().isLength({ min: 5 }).withMessage('Subject must be at least 5 characters'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
], async (req, res) => {
  try {
    console.log('📬 Contact form submission:', req.body.email)
    
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      console.log('❌ Contact validation errors:', errors.array())
      return res.status(400).json({ errors: errors.array() })
    }

    const contact = new Contact(req.body)
    await contact.save()
    console.log('✅ Contact saved successfully:', contact._id)
    
    res.status(201).json({ message: 'Contact form submitted successfully!' })
  } catch (error) {
    console.error('❌ Contact save error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router