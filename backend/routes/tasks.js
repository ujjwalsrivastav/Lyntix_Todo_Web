const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/authMiddleware');

router.use(auth);

// Create Task
router.post('/', async (req, res) => {
    try {
        const { title, description, deadline } = req.body;
        
        if (!title || !deadline) {
            return res.status(400).json({ error: 'Title and deadline are required.' });
        }
        
        const deadlineDate = new Date(deadline);
        if (deadlineDate <= new Date()) {
            return res.status(400).json({ error: 'Deadline must be a future date.' });
        }
        
        const task = new Task({ user: req.user.id, title, description, deadline: deadlineDate });
        await task.save();
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get Tasks with Pagination, Search, Filtering, and Sorting
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        
        const { search, status, sortField, sortOrder } = req.query;
        
        let filter = { user: req.user.id };
        if (search) {
            filter.title = { $regex: search, $options: 'i' };
        }
        if (status) {
            filter.status = status;
        }
        
        let sort = {};
        if (sortField) {
            sort[sortField] = sortOrder === 'desc' ? -1 : 1;
        } else {
            sort['deadline'] = 1;
        }
        
        const totalTasks = await Task.countDocuments(filter);
        const tasks = await Task.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limit);
        
        res.json({
            totalTasks,
            totalPages: Math.ceil(totalTasks / limit),
            currentPage: page,
            tasks
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update Task
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, deadline } = req.body;
        
        const task = await Task.findOne({ _id: id, user: req.user.id });
        if (!task) {
            return res.status(404).json({ error: 'Task not found.' });
        }
        
        if (deadline) {
            const deadlineDate = new Date(deadline);
            if (deadlineDate <= new Date()) {
                return res.status(400).json({ error: 'Deadline must be a future date.' });
            }
            task.deadline = deadlineDate;
        }
        
        if (title) task.title = title;
        if (description !== undefined) task.description = description;
        
        await task.save();
        res.json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Extend Deadline
router.patch('/:id/extend', async (req, res) => {
    try {
        const { id } = req.params;
        const { new_deadline } = req.body;
        
        if (!new_deadline) {
            return res.status(400).json({ error: 'new_deadline is required.' });
        }
        
        const task = await Task.findOne({ _id: id, user: req.user.id });
        if (!task) {
            return res.status(404).json({ error: 'Task not found.' });
        }
        
        const newDeadlineDate = new Date(new_deadline);
        if (newDeadlineDate <= new Date() || newDeadlineDate <= task.deadline) {
            return res.status(400).json({ error: 'New deadline must be in the future and after the current deadline.' });
        }
        
        task.extended_deadline = task.deadline; // track previous deadline
        task.deadline = newDeadlineDate;
        
        await task.save();
        res.json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Mark as completed / Toggle Status
router.patch('/:id/complete', async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findOne({ _id: id, user: req.user.id });
        if (!task) {
            return res.status(404).json({ error: 'Task not found.' });
        }
        
        task.status = task.status === 'completed' ? 'pending' : 'completed';
        await task.save();
        res.json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
