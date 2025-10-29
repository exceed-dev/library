// Logic
// Book Classes
class Book {
  constructor(title, author, pages, readStatus = false) {
    this._id = crypto.randomUUID();
    this._title = title;
    this._author = author;
    this._pages = pages;
    this._readStatus = readStatus; // true = read, false = not read yet.
  }

  //   Getters
  get id() {
    return this._id;
  }

  get title() {
    return this._title;
  }

  get author() {
    return this._author;
  }

  get pages() {
    return this._pages;
  }

  get readStatus() {
    return this._readStatus;
  }

  // Method for toggle
  toggleReadStatus() {
    this._readStatus = !this._readStatus;
  }
}

// Library Classes
class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    // Just accept object from class Book
    if (book instanceof Book) {
      this.books.push(book);
    } else {
      throw new Error("Only Book instances can be added!");
    }
  }

  removeBook(bookId) {
    this.books = this.books.filter((book) => book.id !== bookId);
  }

  toggleBookStatus(bookId) {
    const book = this.books.find((book) => book.id === bookId);
    if (book) {
      book.toggleReadStatus();
    } else {
      console.log("Book not found!");
    }
  }

  getAllBooks() {
    return this.books;
  }
}

// function to create book object and push it to the myLibrary array
function addBookToLibrary(title, author, pages, readStatus) {
  const book = new Book(title, author, pages, readStatus);
  myLibrary.addBook(book);
}

const myLibrary = new Library();

// BrowserUI
// Open dialog modal
const modal = document.getElementById("modal");
const buttonOpen = document.getElementById("button-open"); // button to open modal

buttonOpen.addEventListener("click", () => {
  modal.showModal();
});

// Close dialog modal
const buttonClose = document.getElementById("button-close"); // button to close modal

buttonClose.addEventListener("click", () => {
  modal.close();
});

// Retrieve data from users
const form = document.getElementById("form");
const inputTitle = document.getElementById("input-title");
const inputAuthor = document.getElementById("input-author");
const inputPages = document.getElementById("input-pages");
const inputStatus = document.getElementById("input-status");

form.addEventListener("submit", (e) => {
  const title = inputTitle.value.toLowerCase();
  const author = inputAuthor.value.toLowerCase();
  const pages = parseInt(inputPages.value);
  let status = inputStatus.checked;

  addBookToLibrary(title, author, pages, status);
  renderLibrary();
  clearInput();
  e.preventDefault();
  modal.close();
});

// Clear the input data form after submit
function clearInput() {
  inputTitle.value = "";
  inputAuthor.value = "";
  inputPages.value = "";
  inputStatus.checked = false;
}

// Render myLibrary on browser page
const cardContainer = document.getElementById("card-container");
function renderLibrary() {
  cardContainer.innerHTML = "";

  myLibrary.getAllBooks().forEach((book) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const innerCard = document.createElement("div");
    innerCard.classList.add("inner-card");

    const textContainer = document.createElement("div");
    textContainer.classList.add("text-container");

    const bookTitle = document.createElement("h2");
    bookTitle.classList.add("title");
    bookTitle.textContent = book.title;

    const bookAuthor = document.createElement("p");
    bookAuthor.classList.add("text");
    bookAuthor.textContent = book.author;

    const bookPages = document.createElement("p");
    bookPages.classList.add("text");
    bookPages.textContent = book.pages + " " + "Pages";

    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("button-container");

    const buttonEdit = document.createElement("button");
    buttonEdit.classList.add("button-primary");
    buttonEdit.textContent = "EDIT";
    buttonEdit.setAttribute("data-id", book.id);
    buttonEdit.addEventListener("click", () => {
      const bookId = buttonEdit.dataset.id;
      myLibrary.toggleBookStatus(bookId);
      renderLibrary();
    });

    const buttonDelete = document.createElement("button");
    buttonDelete.classList.add("button-secondary");
    buttonDelete.textContent = "DELETE";
    buttonDelete.setAttribute("data-id", book.id);
    buttonDelete.addEventListener("click", () => {
      const bookId = buttonDelete.dataset.id;
      myLibrary.removeBook(bookId);
      renderLibrary();
    });

    const bookStatus = document.createElement("p");
    bookStatus.classList.add("read-status");
    bookStatus.textContent = book.readStatus ? "Already Read" : "Not Read Yet";

    textContainer.appendChild(bookTitle);
    textContainer.appendChild(bookAuthor);
    textContainer.appendChild(bookPages);
    buttonContainer.appendChild(buttonEdit);
    buttonContainer.appendChild(buttonDelete);
    innerCard.appendChild(textContainer);
    innerCard.appendChild(buttonContainer);
    card.appendChild(innerCard);
    card.appendChild(bookStatus);
    cardContainer.appendChild(card);
  });
}

addBookToLibrary("makanya mikir", "abigail limuria & cania citta", 295, true);

addBookToLibrary("the hobbit", "j.r.r. tolkien", 295, false);

renderLibrary();
