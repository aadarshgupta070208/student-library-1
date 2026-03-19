const Transaction = require('../models/Transaction');
const Book = require('../models/Book');

// @desc    Issue a book
// @route   POST /api/transactions/issue
// @access  Private
exports.issueBook = async (req, res) => {
    try {
        const { bookId } = req.body;
        const studentId = req.student._id;

        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        if (!book.issueAvailable) {
            return res.status(400).json({ message: 'Book is currently not available for issue' });
        }

        // Create transaction
        const transaction = await Transaction.create({
            student: studentId,
            book: bookId,
            type: 'ISSUE'
        });

        // Mark book as unavaliable for issue (assuming 1 copy for simplicity)
        book.issueAvailable = false;
        await book.save();

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Buy a book
// @route   POST /api/transactions/buy
// @access  Private
exports.buyBook = async (req, res) => {
    try {
        const { bookId, address } = req.body;
        const studentId = req.student._id;

        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        if (!address) {
            return res.status(400).json({ message: 'Address is required for buying a book' });
        }

        const transaction = await Transaction.create({
            student: studentId,
            book: bookId,
            type: 'BUY',
            address,
            totalPrice: book.price
        });

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get student transactions
// @route   GET /api/transactions/mytransactions
// @access  Private
exports.getMyTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({ student: req.student._id }).populate('book');
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
