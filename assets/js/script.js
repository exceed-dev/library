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
  if (status) {
    status = "already read";
  } else {
    status = "not read yet";
  }

  addBookToLibrary(title, author, pages, status);
  displayBook();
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

// Constructor function to create a book object
/* function Book(title, author, pages, status) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }

  this.title = title;
  this.author = author;
  this.pages = pages;
  this.status = status;
  this.id = crypto.randomUUID();
}

// function to switch read status
Book.prototype.editStatus = function (buttonEdit, bookStatus) {
  if (this.status === "already read") {
    buttonEdit.textContent = "MARK UNREAD";
  } else if (this.status === "not read yet") {
    buttonEdit.textContent = "MARK READ";
  }

  bookStatus.textContent = this.status;

  buttonEdit.addEventListener("click", () => {
    if (this.status === "already read") {
      this.status = "not read yet";

      buttonEdit.textContent = "MARK READ";
    } else if (this.status === "not read yet") {
      this.status = "already read";

      buttonEdit.textContent = "MARK UNREAD";
    }

    bookStatus.textContent = this.status;
  });
}; */

// Array to store book object
const myLibrary = [];

// function to create book object and push it to the myLibrary array
function addBookToLibrary(title, author, pages, status, books) {
  const book = new Book(title, author, pages, status, books);
  myLibrary.push(book);
}

// console.table(myLibrary);

// function to remove book object from array and UI
function deleteBook(buttonDelete) {
  buttonDelete.addEventListener("click", (e) => {
    const currentBook = e.target.closest("[data-id]");
    for (let i = 0; i < myLibrary.length; i++) {
      if (currentBook.dataset.id === myLibrary[i].id) {
        myLibrary.splice(i, 1);
        currentBook.remove();
        break;
      }
    }
  });
}

const cardContainer = document.getElementById("card-container");
// function to display book objects to the user
function displayBook() {
  const card = document.createElement("div");
  card.classList.add("card");

  const innerCard = document.createElement("div");
  innerCard.classList.add("inner-card");

  const textContainer = document.createElement("div");
  textContainer.classList.add("text-container");

  const bookTitle = document.createElement("h2");
  bookTitle.classList.add("title");

  const bookAuthor = document.createElement("p");
  bookAuthor.classList.add("text");

  const bookPages = document.createElement("p");
  bookPages.classList.add("text");

  const buttonContainer = document.createElement("div");
  buttonContainer.classList.add("button-container");

  const buttonEdit = document.createElement("button");
  buttonEdit.classList.add("button-primary");

  const buttonDelete = document.createElement("button");
  buttonDelete.classList.add("button-secondary");
  buttonDelete.textContent = "DELETE";

  const bookStatus = document.createElement("p");
  bookStatus.classList.add("read-status");

  for (let i = 0; i < myLibrary.length; i++) {
    const bookObj = myLibrary[i];
    const bookId = bookObj.id;

    card.setAttribute("data-id", bookId);

    bookTitle.textContent = bookObj.title;

    bookAuthor.textContent = bookObj.author;

    bookPages.textContent = `${bookObj.pages} pages`;

    deleteBook(buttonDelete);

    bookObj.editStatus(buttonEdit, bookStatus);
  }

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
}

addBookToLibrary(
  "makanya mikir",
  "abigail limuria & cania citta",
  295,
  "already read",
  myLibrary
);
// displayBook();

addBookToLibrary(
  "the hobbit",
  "j.r.r. tolkien",
  295,
  "not read yet",
  myLibrary
);
// displayBook();

console.table(myLibrary);
