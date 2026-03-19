const Book = require('../models/Book');

// @desc    Fetch all books
// @route   GET /api/books
exports.getBooks = async (req, res) => {
    try {
        const books = await Book.find({});
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single book
// @route   GET /api/books/:id
exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (book) {
            res.json(book);
        } else {
            res.status(404).json({ message: 'Book not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a book (for seeding easily)
// @route   POST /api/books
exports.createBook = async (req, res) => {
    try {
        const { title, author, coverImage, description, price, issueAvailable } = req.body;
        const book = new Book({ title, author, coverImage, description, price, issueAvailable });
        const createdBook = await book.save();
        res.status(201).json(createdBook);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
