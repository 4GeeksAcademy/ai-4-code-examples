"use client";

import { useEffect, useContext } from "react";

import LibraryCard from "@/components/library_card/LibraryCard";
import { AppContext } from "@/stores/global_reducer";

const Page = () => {
  // @ts-ignore
  const { store, dispatch } = useContext(AppContext);

  useEffect(() => {
    const getLibrary = async () => {
      const resp = await fetch("https://library.dotlag.space/library");

      if (!resp.ok) {
        return;
      }

      const data = await resp.json();
      dispatch({
        type: "read_books",
        payload: data.books,
      });
    };

    getLibrary();
  }, []);

  return (
    <>
      {store.books.map((book: ILibraryBook) => (
        <LibraryCard book={store.books.length ? book : {}} key={book.id} />
      ))}
    </>
  );
};

export default Page;
