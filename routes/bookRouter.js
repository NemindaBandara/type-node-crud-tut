const express = require("express");
const Book = require("../models/Book");
const sequelize = require("../db");

function routes(Book) {
  const bookRouter = express.Router();
  bookRouter
    .route("/books")

    //create a new book
    .post(async (req, res) => {
      const book = await Book.create(req.body);

      return res.json(book);
    })

    //get all books
    .get(async (req, res) => {
      try {
        const books = await Book.findAll();
        return res.json(books); //
      } catch (error) {
        console.error("Error fetching books:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

  // search by id
  bookRouter
    .route("/book/:id")

    .delete(async (req, res) => {
      try {
        const bookId = req.params.id;
        const book = await Book.findByPk(bookId);
        if (!book) {
          return res.status(404).json({ error: "Book not found" });
        }
        await book.destroy(req.body);
        return res.json({ success: "Book deleted successfully" });
      } catch (error) {
        console.error("Error deleting books:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    })

    .put(async (req, res) => {
      try {
        const bookId = req.params.id;
        const book = await Book.findByPk(bookId);
        if (!book) {
          return res.status(404).json({ error: "Book not found" });
        }
        await book.update(req.body);
        return res.json(book);
      } catch (error) {
        console.error("Error updating books:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    })

    .patch(async (req, res) => {
      try {
        const bookId = req.params.id;
        const book = await Book.findByPk(bookId);
        if (!book) {
          return res.status(404).json({ error: "Book not found" });
        }
        await book.update(req.body);
        return res.json(book);
      } catch (error) {
        console.error("Error updating books:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    })

    .get(async (req, res) => {
      try {
        const bookId = req.params.id;
        const book = await Book.findByPk(bookId);
        if (!book) {
          return res.status(404).json({ error: "Book not found" });
        }
        return res.json(book);
      } catch (error) {
        console.error("Error fetching books:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

  //search by genre
  bookRouter.route("/book").get(async (req, res) => {
    const { genre } = req.query;
    if (!genre) {
      return res.json({ error: "Genre not found" });
    }

    const book = await Book.findOne({ where: { genre } });

    if (!book) {
      return res.json({ error: "Book not found" });
    }

    return res.json(book);
  });
  return bookRouter;
}

module.exports = routes;
