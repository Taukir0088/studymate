const express = require('express')
const mongoose = require('mongoose')
const Note = require('../models/Note')
const protect = require('../middleware/authMiddleware')

const router = express.Router()

// Every note route needs a valid login token
router.use(protect)

function validateNote(body, isUpdate = false) {
  const { title, subject, content } = body

  if (!isUpdate || title !== undefined) {
    if (!title || !title.trim()) return 'Title is required.'
  }
  if (!isUpdate || subject !== undefined) {
    if (!subject || !subject.trim()) return 'Subject is required.'
  }
  if (!isUpdate || content !== undefined) {
    if (!content || !content.trim()) return 'Content is required.'
  }
  return null
}

function validId(req, res) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400).json({ message: 'Invalid note id.' })
    return false
  }
  return true
}

// GET /api/notes
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json({ notes })
  } catch (error) {
    res.status(500).json({ message: 'Could not load notes.' })
  }
})

// POST /api/notes
router.post('/', async (req, res) => {
  try {
    const problem = validateNote(req.body)
    if (problem) return res.status(400).json({ message: problem })

    const { title, subject, content } = req.body
    const note = await Note.create({ title, subject, content, user: req.user._id })
    res.status(201).json({ note })
  } catch (error) {
    res.status(500).json({ message: 'Could not create the note.' })
  }
})

// PUT /api/notes/:id
router.put('/:id', async (req, res) => {
  try {
    if (!validId(req, res)) return

    const problem = validateNote(req.body, true)
    if (problem) return res.status(400).json({ message: problem })

    const { title, subject, content } = req.body
    const updates = {}
    if (title !== undefined) updates.title = title
    if (subject !== undefined) updates.subject = subject
    if (content !== undefined) updates.content = content

    // The filter includes user, so nobody can edit another student's note
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    )

    if (!note) return res.status(404).json({ message: 'Note not found.' })
    res.json({ note })
  } catch (error) {
    res.status(500).json({ message: 'Could not update the note.' })
  }
})

// DELETE /api/notes/:id
router.delete('/:id', async (req, res) => {
  try {
    if (!validId(req, res)) return

    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user._id })

    if (!note) return res.status(404).json({ message: 'Note not found.' })
    res.json({ message: 'Note deleted.' })
  } catch (error) {
    res.status(500).json({ message: 'Could not delete the note.' })
  }
})

module.exports = router