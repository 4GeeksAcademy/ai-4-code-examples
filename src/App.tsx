import resp from "./books";
import LibraryCard from "./components/LibraryCard";
import Test from "./components/Test";

const App = () => {
  return (
    <>
      <div className="container">
        <h1>Hello world!</h1>
        <Test name="Shane" />
        <Test name="Sombra" />
        <Test name="Grizelle" />
        <Test />
        <hr />
        <h1>Books:</h1>
        {resp.books.map((book) => (
          <LibraryCard book={book} key={book.id} />
        ))}
      </div>
    </>
  );
};

export default App;
