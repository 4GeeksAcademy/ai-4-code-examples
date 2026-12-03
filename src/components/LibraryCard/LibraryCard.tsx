import "./LibraryCard.css";

interface LibraryCardProps {
  book?: Book;
}

const LibraryCard = ({ book }: LibraryCardProps) => {
  return (
    <article className="library-card">
      <img src={book?.cover} alt={book?.title} />
      <div>
        <h2>
          {book?.title} - {book?.author} ({book?.year_published})
        </h2>
        <ul>
          <li>{book?.isbn10 || book?.isbn13 || "No ISBN"}</li>
        </ul>
      </div>
    </article>
  );
};

export default LibraryCard;
