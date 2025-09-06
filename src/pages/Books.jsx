import { useEffect, useState } from "react";
import apiClient from "../services/api-client";

const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await apiClient.get("/books/"); // adjust endpoint
        setBooks(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch books.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p>Loading books...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-8 px-4">
      <h1 className="text-4xl font-bold text-center mb-8">Books</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <div
            key={book.id}
            className="card bg-base-100 shadow-lg border border-base-300 p-4"
          >
            <h2 className="text-xl font-bold mb-2">{book.title}</h2>
            <p className="text-sm mb-1">
              <span className="font-semibold">Author: </span>
              {book.author?.name || "Unknown"}
            </p>
            <p className="text-sm mb-1">
              <span className="font-semibold">ISBN: </span>
              {book.ISBN}
            </p>
            <p className="text-sm mb-1">
              <span className="font-semibold">Category: </span>
              {book.category}
            </p>
            <p
              className={`text-sm font-semibold ${
                book.availability ? "text-green-600" : "text-red-600"
              }`}
            >
              {book.availability ? "Available" : "Not Available"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BooksPage;
