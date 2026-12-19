"use client";
import { createContext, JSX, useReducer, type Dispatch } from "react";

type IAction =
  | { type: "create_book"; payload: ILibraryBook }
  | { type: "read_books"; payload: ILibraryBook[] }
  | { type: "update_book"; payload: ILibraryBook }
  | { type: "delete_book"; payload: { id: number } };

interface IAppContext {
  username: string | null;
  token: string | null;
  books: ILibraryBook[];
}

const defaultStore = () => {
  return {
    username: null,
    token: null,
    books: [],
  };
};

const storeReducer = (prevState: IAppContext, action: IAction) => {
  // CRUD operations on books:
  if (action.type === "create_book") {
    return {
      ...prevState,
      books: [...prevState.books, action.payload],
    };
  }

  if (action.type === "read_books") {
    return {
      ...prevState,
      books: action.payload,
    };
  }

  if (action.type == "update_book") {
    const book_idx: number = prevState.books.findIndex(
      (book: ILibraryBook) => book.id === action.payload.id,
    );

    return {
      ...prevState,
      books: prevState.books.toSpliced(book_idx, 1, action.payload),
    };
  }

  if (action.type === "delete_book") {
    const book_idx: number = prevState.books.findIndex(
      (book: ILibraryBook) => book.id === action.payload.id,
    );

    return {
      ...prevState,
      books: prevState.books.toSpliced(book_idx, 1),
    };
  }

  // This just returns previous state if nothing happens.
  return prevState;
};

type ContextValue = {
  store: IAppContext;
  dispatch: Dispatch<IAction>;
};

const AppContext = createContext<ContextValue | undefined>(undefined);

const ContextProvider = ({ children }: { children: JSX.Element }) => {
  const [store, dispatch] = useReducer(storeReducer, defaultStore());

  return (
    <AppContext.Provider value={{ store, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export { AppContext, ContextProvider };
