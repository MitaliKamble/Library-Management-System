const mongoose = require("mongoose");
const Book = require("../models/Book");
const Loan = require("../models/Loan");

const getAllBooks = async (req, res) => {
  try {
    const { search } = req.query;

    let filter = {};

    if (search && search.trim()) {
      filter = {
        $or: [
          {
            title: {
              $regex: search.trim(),
              $options: "i",
            },
          },
          {
            author: {
              $regex: search.trim(),
              $options: "i",
            },
          },
        ],
      };
    }

    const books = await Book.find(filter).sort({ title: 1 });

    const booksWithAvailability = await Promise.all(
      books.map(async (book) => {
        const activeLoans = await Loan.countDocuments({
          book: book._id,
          returnedAt: null,
        });

        return {
          ...book.toObject(),
          availableCopies: Math.max(0, book.totalCopies - activeLoans),
        };
      }),
    );

    res.status(200).json({
      success: true,
      count: booksWithAvailability.length,
      books: booksWithAvailability,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch books",
      error: error.message,
    });
  }
};

// GET: Fetch a single book by ID
const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    const activeLoans = await Loan.countDocuments({
      book: book._id,
      returnedAt: null,
    });

    const availableCopies = Math.max(0, book.totalCopies - activeLoans);

    res.status(200).json({
      success: true,
      book: {
        ...book.toObject(),
        availableCopies,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch book",
      error: error.message,
    });
  }
};

module.exports = {
  getAllBooks,
  getBookById,
};
