import { json } from "stream/consumers";

interface LibraryCardProps {
  book: ILibraryBook;
}

const LibraryCard = ({ book }: LibraryCardProps) => {
  return (
    <article className="max-w-lg px-2 py-3 border-solid border-white border-2 rounded-md mb-3 mx-auto">
      <h2>{book?.title}</h2>
      <h3>{book?.author || "Unknown Author"}</h3>
    </article>
  );
};

export default LibraryCard;
