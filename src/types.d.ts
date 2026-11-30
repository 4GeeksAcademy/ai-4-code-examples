interface BookResp {
  books: Book[];
  count: number;
}

interface Book {
  id: number;
  title: string;
  cover: string;
  author: string;
  num_pages: number;
  year_published: number;
  isbn10: string | null;
  isbn13: string | null;
  have_read: boolean;
  is_awesome: boolean;
}
