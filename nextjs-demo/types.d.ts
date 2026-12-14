interface IBook {
  title: string;
  pages: Record<number, IPage>;
}

interface ILibraryBook {
  title: string;
  author?: string | null;
  cover?: string | null;
  num_pages?: number | null;
  year_published?: number | null;
  isbn13?: string | null;
  isbn10?: string | null;
  is_awesome?: boolean;
  have_read?: boolean;
  id?: number | null;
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
