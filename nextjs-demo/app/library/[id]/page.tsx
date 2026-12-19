"use client";
import { Suspense, use, useContext } from "react";

import LibraryCard from "@/components/library_card/LibraryCard";
import { AppContext } from "@/stores/global_reducer";

interface BookPageParams {
  params: Promise<{ id: string }>;
}

const BookDetails = ({ params }: BookPageParams) => {
  const { id } = use(params);
  const { context } = useContext(AppContext);

  if (!context) {
    throw new Error("BookDetails must be rendered inside ContextProvider");
  }

  const book = context.store.books.find((book) => String(book.id) === id);

  return book ? (
    <LibraryCard book={book} />
  ) : (
    <p>Book not available in the library.</p>
  );
};

const Page = ({ params }: BookPageParams) => {
  return (
    <Suspense fallback={<p>Loading book...</p>}>
      <BookDetails params={params} />
    </Suspense>
  );
};

export default Page;
