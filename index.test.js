const {
  getByLabelText,
  getByText,
  fireEvent,
} = require("@testing-library/dom");
const { setupSaveButton } = require("./index.js");

let mockLocalStorage;
const html = `
    <label for="input-username">Användarnamn:</label>
    <input id="input-username" />
    <button id="save-button">Spara</button>`;

describe("Test localstorage", () => {
  beforeEach(() => {
    document.body.innerHTML = html;

    mockLocalStorage = (() => {
      let store = {};
      return {
        getItem: jest.fn((key) => store[key] || null),
        setItem: jest.fn((key, value) => {
          store[key] = value.toString();
        }),
        deleteItem: jest.fn((key) => {
          delete store[key];
        }),
        clear: jest.fn(() => {
          store = {};
        }),
      };
    })();

    Object.defineProperty(window, "localStorage", {
      value: mockLocalStorage,
    });
  });

  it("should get saved name from localStorage", () => {
    mockLocalStorage.getItem.mockReturnValue("Ada");
    setupSaveButton();

    const inputElem = getByLabelText(document.body, "Användarnamn:");

    expect(inputElem.value).toBe("Ada");
    expect(mockLocalStorage.getItem).toHaveBeenCalledWith("username");
  });

  it("should save name to localStorage on click", () => {
    setupSaveButton();

    const inputElem = getByLabelText(document.body, "Användarnamn:");
    const buttonElem = getByText(document.body, "Spara");

    fireEvent.input(inputElem, { target: { value: "Christoffer" } });
    fireEvent.click(buttonElem);

    setTimeout(() => {
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
        "username",
        "Christoffer"
      );
    }, 100);
  });
});
