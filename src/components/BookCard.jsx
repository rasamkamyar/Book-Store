import "./BookCard.css";

function formatYear(year) {
  return year < 0 ? `${Math.abs(year)} BC` : year;
}

function BookCard({ book, added, onAdd }) {
  return (
    <article className="book-card">
      {added && <span className="book-card__badge">Added</span>}
      <img className="book-card__cover" src={book.image} alt={book.title} />
      <div className="book-card__body">
        <h2 className="book-card__title">{book.title}</h2>
        <p className="book-card__author">{book.author}</p>
        <p className="book-card__country">{book.country}</p>
        <ul className="book-card__meta">
          <li>{book.language}</li>
          <li>{book.pages} pages</li>
          <li>{formatYear(book.year)}</li>
        </ul>
        <div className="book-card__actions">
          <a
            className="book-card__link"
            href={book.link.trim()}
            target="_blank"
            rel="noreferrer"
          >
            Details
          </a>
          <button
            type="button"
            className={`book-card__add ${added ? "is-added" : ""}`}
            onClick={() => onAdd(book.id)}
          >
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
