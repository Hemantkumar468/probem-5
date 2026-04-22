//-----------pre-written code starts----------
import BookRepository from "./book.repository.js";

export default class BookController {
  constructor() {
    this.bookRepository = new BookRepository();
  }

  //book creation
  createBook = async (req, res) => {
    const { title, author, genre, copies, availableCopies } = req.body;
    try {
      const bookData = {
        title,
        author,
        genre,
        copies,
        availableCopies,
      };
      await this.bookRepository.createBook(bookData);
      res.status(201).json(bookData);
    } catch (err) {
      console.log(err);
      res.status(500).json({ error: "Failed to create a new book" });
    }
  };

  //filtering the book by id
  getOne = async (req, res) => {
    const { bookId } = req.params;
    console.log(bookId);

    try {
      const book = await this.bookRepository.getOne(bookId);
      if (!book) {
        res.status(404).send("book  not found.");
      } else {
        res.status(200).send(book);
      }
    } catch (err) {
      console.log(err);
      res.status(500).json({ error: "Failed to find book" });
    }
  };

  //---------------pre-written code ends-----------------

  // Complete the functions below:

  // filtering the books based on genre
listBooksByGenre = async (req, res) => {
  try {
    const { genre } = req.params;
    const books = await this.bookRepository.listBooksByGenre(genre);
    res.status(200).json(books);
  } catch (err) {
    res.status(500).send("Error filtering books by genre");
  }
};

// increasing the count of available books
updateBookAvailability = async (req, res) => {
  try {
    const { bookId } = req.params;
    const { extraCount } = req.body;
    const updatedBook = await this.bookRepository.updateBookAvailability(bookId, extraCount);
    
    if (!updatedBook) {
      return res.status(404).send("Book not found");
    }
    res.status(200).json(updatedBook);
  } catch (err) {
    res.status(500).send("Error updating book availability");
  }
};

// deletion of book
deleteBook = async (req, res) => {
  try {
    const { bookId } = req.params;
    const deletedBook = await this.bookRepository.deleteBook(bookId);
    
    if (!deletedBook) {
      return res.status(404).send("Book not found");
    }
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).send("Error deleting book");
  }
};
}
