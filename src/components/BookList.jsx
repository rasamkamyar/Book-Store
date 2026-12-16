import { useState } from "react";
import { books } from "../constants/mockData";
import BookCard from "./BookCard";
import "./BookList.css";

function BookList({ addedIds, addedBooks, onAdd }) {
  const [query, setQuery] = useState("");

  const filteredBooks = books.filter((book) => {
    const text = `${book.title} ${book.author} ${book.language}`.toLowerCase();
    return text.includes(query.trim().toLowerCase());
  });
  
  return (
    <section className="book-list">
      <div className="book-list__toolbar">
        <input
          className="book-list__search"
          type="search"
          placeholder="Search by title, author or language"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p className="book-list__count">{filteredBooks.length} books</p>
      </div>

      <div className="book-list__content">
        <div className="book-list__grid">
          {filteredBooks.length ? (
            filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                added={addedIds.includes(book.id)}
                onAdd={onAdd}
              />
            ))
          ) : (
            <p className="book-list__empty">No books found.</p>
          )}
        </div>

        <aside className="added">
          <h3 className="added__title">Added</h3>
          {addedBooks.length ? (
            <ul className="added__list">
              {addedBooks.map((book) => (
                <li key={book.id} className="added__item">
                  <img src={book.image} alt="" />
                  <div>
                    <p>{book.title}</p>
                    <span>{book.author}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="added__empty">No books added yet.</p>
          )}
        </aside>
      </div>
    </section>
  );
}

export default BookList;
