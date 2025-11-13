function setupSaveButton() {
  const buttonElem = document.querySelector("#save-button");
  const inputElem = document.querySelector("#input-username");

  const savedName = localStorage.getItem("username");
  console.log("savedName:", savedName);

  if (savedName) inputElem.value = savedName;

  buttonElem.addEventListener("click", () => {
    const name = inputElem.value.trim();

    if (name) localStorage.setItem("username", name);
  });
}

module.exports = { setupSaveButton };
