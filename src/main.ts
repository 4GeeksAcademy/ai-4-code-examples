import "./style.css";
import books from "./books";

const createBookHtml = (book: Book) => {
  return `
    <li>
      <h1>${book.title} - by ${book.author}</h1>
    </li>
  `;
};

window.onload = () => {
  const app = document.querySelector("#app");

  if (!app) {
    return;
  }

  app.innerHTML = `
  <ul>
    ${books.books.map((elem) => createBookHtml(elem))}
  </ul>
  `;
};
