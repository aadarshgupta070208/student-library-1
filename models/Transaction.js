const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Book',
        required: true
    },
    type: {
        type: String,
        enum: ['ISSUE', 'BUY'],
        required: true
    },
    address: {
        type: String,
        required: function() { return this.type === 'BUY'; }
    },
    totalPrice: {
        type: Number,
        required: function() { return this.type === 'BUY'; }
    },
    status: {
        type: String,
        enum: ['PENDING', 'COMPLETED', 'RETURNED'],
        default: 'COMPLETED'
    }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
