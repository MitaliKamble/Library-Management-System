
const express = require("express");
const router = express.Router();

const getAllUsers = require("../controllers/user.controllers")

// GET all users
router.get("/", getAllUsers);

module.exports = router;
