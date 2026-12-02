const express = require('express')
const mongoose = require('mongoose')
const Task = require('../models/Task')
const protect = require('../middleware/authMiddleware')

const router = express.Router()

// Every route in this file needs a valid login token
router.use(protect)

const PRIORITIES = ['Low', 'Medium', 'High']
const STATUSES = ['Pending', 'Completed']

// Checks the data sent by the browser. Returns an error message or null.
function validateTask(body, isUpdate = false) {
  const { title, subject, dueDate, priority, status } = body

  if (!isUpdate || title !== undefined) {
    if (!title || !title.trim()) return 'Title is required.'
  }
  if (!isUpdate || subject !== undefined) {
    if (!subject || !subject.trim()) return 'Subject is required.'
  }
  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    return 'Priority must be Low, Medium or High.'
  }
  if (status !== undefined && !STATUSES.includes(status)) {
    return 'Status must be Pending or Completed.'
  }
  if (dueDate && isNaN(new Date(dueDate).getTime())) {
    return 'Due date is not a valid date.'
  }
  return null
}

function validId(req, res) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400).json({ message: 'Invalid task id.' })
    return false
  }
  return true
}

// GET /api/tasks  - all tasks of the logged-in user
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json({ tasks })
  } catch (error) {
    res.status(500).json({ message: 'Could not load tasks.' })
  }
})

// POST /api/tasks  - create a task
router.post('/', async (req, res) => {
  try {
    const problem = validateTask(req.body)
    if (problem) return res.status(400).json({ message: problem })

    const { title, subject, description, dueDate, priority, status } = req.body
    const task = await Task.create({
      title,
      subject,
      description,
      dueDate: dueDate || null,
      priority,
      status,
      user: req.user._id,
    })
    res.status(201).json({ task })
  } catch (error) {
    res.status(500).json({ message: 'Could not create the task.' })
  }
})

// PUT /api/tasks/:id  - update a task (also used for mark completed / reopen)
router.put('/:id', async (req, res) => {
  try {
    if (!validId(req, res)) return

    const problem = validateTask(req.body, true)
    if (problem) return res.status(400).json({ message: problem })

    const { title, subject, description, dueDate, priority, status } = req.body
    const updates = {}
    if (title !== undefined) updates.title = title
    if (subject !== undefined) updates.subject = subject
    if (description !== undefined) updates.description = description
    if (dueDate !== undefined) updates.dueDate = dueDate || null
    if (priority !== undefined) updates.priority = priority
    if (status !== undefined) updates.status = status

    // The filter includes user, so nobody can edit another student's task
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    )

    if (!task) return res.status(404).json({ message: 'Task not found.' })
    res.json({ task })
  } catch (error) {
    res.status(500).json({ message: 'Could not update the task.' })
  }
})

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
  try {
    if (!validId(req, res)) return

    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id })

    if (!task) return res.status(404).json({ message: 'Task not found.' })
    res.json({ message: 'Task deleted.' })
  } catch (error) {
    res.status(500).json({ message: 'Could not delete the task.' })
  }
})

module.exports = router