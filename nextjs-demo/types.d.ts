interface IBook {
  title: string;
  pages: Record<number, IPage>;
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
