const express = require("express");
const router = express.Router();

const identifyUser = require("../middleware/identifyUser");
const {borrowBook, getMyLoans, getAllActiveLoans, returnBook } = require("../controllers/loan.controller");

router.use(identifyUser);

// Middleware: Check user role
const allowRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Access denied. You don't have permission."
            });
        }

        next();
    };
};

router.post("/", allowRoles("member"), borrowBook)
router.get("/my", allowRoles("member"), getMyLoans);
router.get("/", allowRoles("librarian"), getAllActiveLoans);
router.patch("/:id/return", allowRoles("member", "librarian"), returnBook);

module.exports = router;