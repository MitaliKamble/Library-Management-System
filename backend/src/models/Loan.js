
const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        book: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Book",
            required: true
        },

        borrowedAt: {
            type: Date,
            default: Date.now
        },

        dueDate: {
            type: Date,
            required: true
        },

        returnedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const Loan = mongoose.model("Loan", loanSchema);

module.exports = Loan;
