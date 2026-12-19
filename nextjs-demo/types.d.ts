interface IBook {
  title: string;
  pages: IPage[];
}

interface ILibraryBook {
  id?: number | null;
  title?: string | null;
  author?: string | null;
  cover?: string | null;
  num_pages?: number | null;
  year_published?: number | null;
  isbn13?: string | null;
  isbn10?: string | null;
  is_awesome?: boolean;
  have_read?: boolean;
}

interface IPage {
  page_number: number;
  img: string | null;
  img_alt: string | null;
  passage: string;
  choices: IChoice[];
  is_ending: boolean;
}

interface IChoice {
  description: string;
  target_page: number;
}
