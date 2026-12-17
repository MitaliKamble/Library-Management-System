const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/database");
const userRoute = require("./src/routes/user.routes");
const loanRoute = require("./src/routes/loan.routes");
const bookRoute = require("./src/routes/book.routes");

// Configure environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use("/api/users", userRoute);
app.use("/api/loans", loanRoute);
app.use("/api/books", bookRoute);


// Root route
app.get("/", (req, res) => {
    console.log("GET request received!");

    res.status(200).send("Library Management API is running!");
});

// Start server
const startServer = async () => {
    try {
        // Connect to MongoDB
        await connectDB();

        const PORT = process.env.PORT || 8000;

        app.listen(PORT, () => {
            console.log(`Server is listening on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
