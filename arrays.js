const arrayValues = [...document.querySelectorAll(".array-value")];
const arraySelection = document.querySelector("#arraySelection");

arrayValues.forEach((button) => {
  button.addEventListener("click", () => {
    arrayValues.forEach((valueButton) => {
      const selected = valueButton === button;
      valueButton.classList.toggle("is-selected", selected);
      valueButton.setAttribute("aria-pressed", String(selected));
    });

    arraySelection.textContent = `values[${button.dataset.index}] → ${button.textContent}`;
  });
});
