const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    coverImage: {
        type: String,
        default: 'https://via.placeholder.com/300x400?text=Book+Cover'
    },
    description: {
        type: String,
        required: true
    },
    issueAvailable: {
        type: Boolean,
        default: true
    },
    price: {
        type: Number,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);
