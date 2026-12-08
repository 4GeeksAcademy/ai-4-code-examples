const cyoa_book: IBook = {
  title: "The perilous adventure of the persnickety programmer!",
  pages: {
    0: {
      page_number: 0,
      img: "/everything_explodes.jpg",
      img_alt: "A scan of a page from a choose your own adventure book.",
      passage: "Lorem ipsum sic dolor amet.",
      choices: [
        {
          description: "Focus and write some code",
          target_page: 1,
        },
        {
          description:
            "Give up and do the chores that you said you would do when you next took a break",
          target_page: 2,
        },
        {
          description: "Get sidetracked and play a video game",
          target_page: 3,
        },
      ],
      is_ending: false,
    },
    1: {
      page_number: 0,
      img: "/everything_explodes.jpg",
      img_alt: "A scan of a page from a choose your own adventure book.",
      passage:
        "You start writing some code, but then you get a call and suddenly it's two hours later and you haven't done much of anything since.",
      choices: [
        {
          description:
            "Give up and do the chores that you said you would do when you next took a break",
          target_page: 2,
        },
      ],
      is_ending: false,
    },
    2: {
      page_number: 0,
      img: "/everything_explodes.jpg",
      img_alt: "A scan of a page from a choose your own adventure book.",
      passage:
        "You don't write any code, but at least your living space looks good now.",
      choices: [],
      is_ending: true,
    },
    3: {
      page_number: 0,
      img: "/everything_explodes.jpg",
      img_alt: "A scan of a page from a choose your own adventure book.",
      passage:
        "You don't write any code, but at least you had fun (if you consider killing the same boss 2000 times to be fun.)",
      choices: [],
      is_ending: true,
    },
  },
};

export default cyoa_book;
