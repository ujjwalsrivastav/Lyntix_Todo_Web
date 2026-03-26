const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, default: null },
    deadline: { type: Date, required: true },
    extended_deadline: { type: Date, default: null },
    status: { type: String, enum: ['pending', 'completed'], default: 'pending' }
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

// Transform output to rename _id to id so frontend needs no changes
TaskSchema.set('toJSON', {
    transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
    }
});

const Task = mongoose.model('Task', TaskSchema);

module.exports = Task;
