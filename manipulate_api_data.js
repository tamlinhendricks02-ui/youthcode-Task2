const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api";

async function runLibraryExercise() {
  try {
    // Fetch all books
    const booksRes = await fetch(`${BASE_URL}/books`);
    const books = await booksRes.json();

    // 1. Keep only Fantasy books
    const fantasyBooks = books.filter((book) => book.genre === "Fantasy");
    console.log("1. Fantasy Books:", fantasyBooks);

    // 2. Order books by rating, highest first
    const sortedByRating = [...books].sort((a, b) => b.rating - a.rating);
    console.log("2. Sorted by Rating:", sortedByRating);

    // 3. First book published before 1950
    const bookBefore1950 = books.find((book) => book.publishedYear < 1950);
    console.log("3. First Book Before 1950:", bookBefore1950);

    // 4. Average number of pages, rounded to 1 decimal place
    const totalPages = books.reduce((sum, book) => sum + book.pages, 0);
    const averagePages = Number((totalPages / books.length).toFixed(1));
    console.log("4. Average Pages:", averagePages);

    // 5. Fetch authors and add authorName to each book
    const authorsRes = await fetch(`${BASE_URL}/authors`);
    const authors = await authorsRes.json();

    const booksWithAuthors = books.map((book) => {
      const author = authors.find((a) => a.id === book.authorId);
      return {
        ...book,
        authorName: author ? author.name : "Unknown Author",
      };
    });
    console.log("5. Books with Author Names:", booksWithAuthors);

    // 6. Fetch author /authors/6 and list the titles they wrote
    const authorSixRes = await fetch(`${BASE_URL}/authors/6`);
    const authorSix = await authorSixRes.json();

    const authorSixTitles = books
      .filter((book) => book.authorId === authorSix.id)
      .map((book) => book.title);
    console.log(`6. Titles by ${authorSix.name}:`, authorSixTitles);

    // 7. Fetch loans for memberId=1 and log count
    const loansRes = await fetch(`${BASE_URL}/loans?memberId=1`);
    const memberOneLoans = await loansRes.json();
    console.log("7. Books Borrowed by Member 1:", memberOneLoans.length);

  } catch (error) {
    console.error("Error running API exercise:", error);
  }
}

runLibraryExercise();