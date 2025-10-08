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
