const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
}, {
    timestamps: true
});

// Transform output to rename _id to id so frontend needs no changes
UserSchema.set('toJSON', {
    transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.password; // do not return password in JSON
    }
});

const User = mongoose.model('User', UserSchema);

module.exports = User;
