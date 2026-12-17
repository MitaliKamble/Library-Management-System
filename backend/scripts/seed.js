const mongoose = require("mongoose");
const dotenv = require("dotenv");

const User = require("../src/models/User");
const Book = require("../src/models/Book");

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected for seeding");

    // Clear existing users and books
    await User.deleteMany({});
    await Book.deleteMany({});

    // Sample users
    const users = await User.insertMany([
      {
        name: "Bob",
        role: "member",
      },
      {
        name: "Rahul",
        role: "member",
      },
      {
        name: "Priya",
        role: "member",
      },
      {
        name: "Alice",
        role: "member",
      },
      {
        name: "Library Admin",
        role: "librarian",
      },
    ]);

    // Sample books
    const books = await Book.insertMany([
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        totalCopies: 5,
      },
      {
        title: "Atomic Habits",
        author: "James Clear",
        totalCopies: 3,
      },
      {
        title: "Clean Code",
        author: "Robert C. Martin",
        totalCopies: 2,
      },
      {
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        totalCopies: 4,
      },
      {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        totalCopies: 3,
      },
      {
        title: "Deep Work",
        author: "Cal Newport",
        totalCopies: 2,
      },
      {
        title: "Data Science from Scratch",
        author: "Joel Grus",
        totalCopies: 2,
      },
      {
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        totalCopies: 2,
      },
      {
        title: "Database System Concepts",
        author: "Abraham Silberschatz",
        totalCopies: 4,
      },
      {
        title: "Computer Networking: A Top-Down Approach",
        author: "James Kurose",
        totalCopies: 2,
      },
    ]);

    console.log(`${users.length} users inserted`);
    console.log(`${books.length} books inserted`);

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    // Close database connection
    await mongoose.connection.close();
    console.log("MongoDB connection closed");
  }
};

seedDatabase();
