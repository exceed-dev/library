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

    clearInput();
    e.preventDefault();
});

// Clear the input data form after submit
function clearInput() {
    inputTitle.value = "";
    inputAuthor.value = "";
    inputPages.value = "";
    inputStatus.checked = false;
}
