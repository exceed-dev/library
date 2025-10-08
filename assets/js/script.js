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
function Book(title, author, pages, status) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }

    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;
    this.id = crypto.randomUUID();
}

// Array to store book object
const myLibrary = [];

// function to create book object and push it to the myLibrary array
function addBookToLibrary(title, author, pages, status) {
    const book = new Book(title, author, pages, status);
    myLibrary.push(book);
}

addBookToLibrary(
    "Makanya mikir",
    "Abigail Limuria & Cania Citta",
    295,
    "Already read"
);
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, "Not read yet");

console.table(myLibrary);
