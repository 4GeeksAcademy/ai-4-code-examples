"use client";

import LibraryCard from "@/components/library_card/LibraryCard";
import { useEffect, useState } from "react";

const Page = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const getLibrary = async () => {
      const resp = await fetch("https://library.dotlag.space/library");

      if (!resp.ok) {
        return;
      }

      const data = await resp.json();
      setBooks(data.books);
    };

    getLibrary();
  }, []);

  return (
    <>
      {books.map(book => <LibraryCard book={books.length ? book : {}} />)}
    </>
  );
};

export default Page;
