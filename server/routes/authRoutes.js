const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const protect = require('../middleware/authMiddleware')

const router = express.Router()
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const avatarPattern = /^data:image\/(jpeg|png|webp);base64,/

function createToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar || '',
    course: user.course || '',
    semester: user.semester || '',
    bio: user.bio || '',
    createdAt: user.createdAt,
  }
}

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body

    if (!name || name.trim().length < 2) {
      return res.status(400).json({ message: 'Please enter your full name.' })
    }
    if (!email || !emailPattern.test(email)) {
      return res.status(400).json({ message: 'Enter a valid email address.' })
    }
    if (!password || password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters.' })
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match.' })
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() })
    if (existing) {
      return res.status(409).json({ message: 'This email is already registered.' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, passwordHash })

    res.status(201).json({ token: createToken(user._id), user: publicUser(user) })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This email is already registered.' })
    }
    res.status(500).json({ message: 'Something went wrong. Please try again.' })
  }
})

// POST /api/auth/signin
router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() })
    const passwordOk = user ? await bcrypt.compare(password, user.passwordHash) : false

    if (!user || !passwordOk) {
      return res.status(401).json({ message: 'Wrong email or password.' })
    }

    res.json({ token: createToken(user._id), user: publicUser(user) })
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong. Please try again.' })
  }
})

// GET /api/auth/me (private)
router.get('/me', protect, (req, res) => {
  res.json({ user: publicUser(req.user) })
})

// PUT /api/auth/profile (private) - update profile details and photo
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, course, semester, bio, avatar } = req.body

    if (!name || name.trim().length < 2) {
      return res.status(400).json({ message: 'Please enter your full name.' })
    }
    if (course && course.length > 60) {
      return res.status(400).json({ message: 'Course must be 60 characters or less.' })
    }
    if (bio && bio.length > 200) {
      return res.status(400).json({ message: 'Bio must be 200 characters or less.' })
    }
    if (avatar && (!avatarPattern.test(avatar) || avatar.length > 200000)) {
      return res.status(400).json({ message: 'Profile photo is not valid or is too large.' })
    }

    const updates = {
      name: name.trim(),
      course: (course || '').trim(),
      semester: semester || '',
      bio: (bio || '').trim(),
    }
    if (avatar !== undefined) updates.avatar = avatar || ''

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    }).select('-passwordHash')

    res.json({ user: publicUser(user) })
  } catch (error) {
    res.status(500).json({ message: 'Could not update your profile.' })
  }
})

module.exports = router