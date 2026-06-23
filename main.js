const button = document.querySelector("button");
const bookList = document.querySelector("table");

// Add Book
button.addEventListener("click", function () {
  let title = document.getElementById("title").value;
  let author = document.getElementById("author").value;
  let isbn = document.getElementById("isbn").value;

  if (title === "" || author === "" || isbn === "") {
    alert("Please fill all fields!");
    return;
  }

  let book = { title, author, isbn };

  createRow(book);
  addBookListToLocalStorage(book);
  clearAllFields();
});

// Clear Inputs
function clearAllFields() {
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("isbn").value = "";
}

// Create Row
function createRow(book) {
  let tr = document.createElement("tr");

  tr.innerHTML = `
    <td>${book.title}</td>
    <td>${book.author}</td>
    <td>${book.isbn}</td>
    <td><button class="delete">❌</button></td>
  `;

  bookList.appendChild(tr);
}

// Delete Book
bookList.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.parentElement.remove();
  }
});

// Local Storage
function addBookListToLocalStorage(book) {
  let books;

  if (localStorage.getItem("books") === null) {
    books = [];
  } else {
    books = JSON.parse(localStorage.getItem("books"));
  }

  books.push(book);
  localStorage.setItem("books", JSON.stringify(books));
}
