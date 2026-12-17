const mongoose = require("mongoose");
const Loan = require("../models/Loan");
const Book = require("../models/Book");

//Borrow book
const borrowBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Book Id",
      });
    }

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(4040).json({
        success: false,
        message: "Book not found",
      });
    }

    const activeLoans = await Loan.countDocuments({
      user: userId,
      returnedAt: null,
    });

    if (activeLoans >= 3) {
      return res.status(400).json({
        success: false,
        message: "You can borrow a maximum of 3 books",
      });
    }

    const activeBookLoans = await Loan.countDocuments({
      user: userId,
      returnedAt: null,
    });

    const availableCopies = book.totalCopies - activeBookLoans;

    if (availableCopies <= 0) {
      return res.status(400).json({
        success: false,
        message: "No copies of this book are currently available!",
      });
    }

    const borrowedAt = new Date();
    const dueDate = new Date(borrowedAt);

    dueDate.setDate(dueDate.getDate() + 14);

    //create loan
    const loan = await Loan.create({
      user: userId,
      book: bookId,
      borrowedAt,
      dueDate,
    });

    res.status(201).json({
      success: true,
      message: "Book borrowed successfully",
      loan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to borrow book",
      error: error.message,
    });
  }
};

const getMyLoans = async (req, res) => {
  try {
    const loans = await Loan.find({
      user: req.user._id,
      returnedAt: null,
    })
      .populate("book", "title author")
      .sort({ borrowedAt: -1 });

    const loanWithStatus = loans.map((loan) => {
      const loanDate = loan.toObject();

      return {
        ...loanDate,
        isOverdue: new Date() > loan.dueDate,
      };
    });

    res.status(200).json({
      success: true,
      count: loanWithStatus.length,
      loans: loanWithStatus,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch your loans",
      error: error.message,
    });
  }
};

// GET: Librarian views all active loans
const getAllActiveLoans = async (req, res) => {
    try {
        const loans = await Loan.find({
            returnedAt: null
        })
            .populate("user", "name role")
            .populate("book", "title author")
            .sort({ dueDate: 1 });

        const loansWithStatus = loans.map((loan) => {
            const loanData = loan.toObject();

            return {
                ...loanData,
                isOverdue: new Date() > loan.dueDate
            };
        });

        res.status(200).json({
            success: true,
            count: loansWithStatus.length,
            loans: loansWithStatus
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch active loans",
            error: error.message
        });
    }
};


// PATCH: Return a book
const returnBook = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid loan ID"
            });
        }

        const loan = await Loan.findById(id);

        if (!loan) {
            return res.status(404).json({
                success: false,
                message: "Loan not found"
            });
        }

        // Members can return only their own books.
        // Librarians can return books for any member.
        const isLibrarian = req.user.role === "librarian";
        const isOwner = loan.user.toString() === req.user._id.toString();

        if (!isLibrarian && !isOwner) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to return this book"
            });
        }

        if (loan.returnedAt !== null) {
            return res.status(400).json({
                success: false,
                message: "This book has already been returned"
            });
        }

        // Update only if the loan is still active
        const updatedLoan = await Loan.findOneAndUpdate(
            {
                _id: id,
                returnedAt: null
            },
            {
                returnedAt: new Date()
            },
            {
                new: true
            }
        );

        if (!updatedLoan) {
            return res.status(400).json({
                success: false,
                message: "This book has already been returned"
            });
        }

        res.status(200).json({
            success: true,
            message: "Book returned successfully",
            loan: updatedLoan
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to return book",
            error: error.message
        });
    }
};

module.exports = { borrowBook, getMyLoans, getAllActiveLoans, returnBook};