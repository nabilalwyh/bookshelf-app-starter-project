const cancelButton = document.getElementById("cancelEditButton");
cancelButton.addEventListener("click", () => {
  document.querySelector(".edit-section").classList.add("hidden");
});

// Generate ID
const generateID = () => {
  return +new Date();
};

// Tambah Buku
const tambahBuku = () => {
  const inputTitle = document.getElementById("bookFormTitle");
  const inputYear = document.getElementById("bookFormYear");
  const inputAuthor = document.getElementById("bookFormAuthor");
  const inputIsComplete = document.getElementById("bookFormIsComplete");

  const newBook = {
    id: generateID(),
    title: inputTitle.value,
    author: inputAuthor.value,
    year: parseInt(inputYear.value),
    isComplete: inputIsComplete.checked,
  };

  let bookList = JSON.parse(localStorage.getItem("bookList")) || [];
  bookList.push(newBook);
  localStorage.setItem("bookList", JSON.stringify(bookList));

  inputTitle.value = "";
  inputAuthor.value = "";
  inputYear.value = "";
  inputIsComplete.checked = false;
};

// Set form edit
const setEditForm = () => {
  const activeBookID = parseInt(localStorage.getItem("activeBook"));
  let bookList = JSON.parse(localStorage.getItem("bookList")) || [];
  const [activeBook] = bookList.filter((book) => book.id === activeBookID);

  if (!activeBook) return;

  document.getElementById("bookEditFormTitle").value = activeBook.title;
  document.getElementById("bookEditFormAuthor").value = activeBook.author;
  document.getElementById("bookEditFormYear").value = activeBook.year;
  document.getElementById("bookEditFormIsComplete").checked =
    activeBook.isComplete;
};

// Edit Buku
const editBuku = () => {
  const activeBookID = parseInt(localStorage.getItem("activeBook"));
  let bookList = JSON.parse(localStorage.getItem("bookList")) || [];

  const newBook = {
    id: activeBookID,
    title: document.getElementById("bookEditFormTitle").value,
    author: document.getElementById("bookEditFormAuthor").value,
    year: parseInt(document.getElementById("bookEditFormYear").value),
    isComplete: document.getElementById("bookEditFormIsComplete").checked,
  };

  const editedBookList = bookList.map((book) =>
    book.id !== activeBookID ? book : newBook
  );

  localStorage.setItem("bookList", JSON.stringify(editedBookList));
  document.querySelector(".edit-section").classList.add("hidden");
};

// Hapus Buku
const hapusBuku = (id) => {
  let bookList = JSON.parse(localStorage.getItem("bookList")) || [];
  localStorage.setItem(
    "bookList",
    JSON.stringify(bookList.filter((book) => book.id !== id))
  );
};

// Update status selesai/belum
const updateBookStatus = (id) => {
  let bookList = JSON.parse(localStorage.getItem("bookList")) || [];
  bookList = bookList.map((book) =>
    book.id === id ? { ...book, isComplete: !book.isComplete } : book
  );
  localStorage.setItem("bookList", JSON.stringify(bookList));
};

// Render buku ke DOM
function renderBooks(list) {
  const buildBookHTML = (book) => `
    <div data-bookid="${book.id}" data-testid="bookItem" class="book-card">
      <h3 data-testid="bookItemTitle">${book.title}</h3>
      <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
      <p data-testid="bookItemYear">Tahun: ${book.year}</p>
      <div class="button-container">
        <button data-testid="bookItemIsCompleteButton" class="button-primary button-book" onclick="updateBookStatus(${
          book.id
        }); updateNodes();">
          ${!book.isComplete ? "Selesai dibaca" : "Belum selesai dibaca"}
        </button>
        <button data-testid="bookItemDeleteButton" class="button-delete button-book" onclick="hapusBuku(${
          book.id
        }); updateNodes();">
          <img src="assets/img/delete.svg" alt="delete icon" />
        </button>
        <button data-testid="bookItemEditButton" class="button-edit button-book" onclick="document.querySelector('.edit-section').classList.remove('hidden'); localStorage.setItem('activeBook', String(${
          book.id
        })); setEditForm()">
          <img src="assets/img/edit.svg" alt="edit icon" />
        </button>
      </div>
    </div>
  `;

  // rak belum selesai
  const incompleteBookList = list.filter((book) => !book.isComplete);
  document.getElementById("incompleteBookList").innerHTML =
    incompleteBookList.length
      ? incompleteBookList.map(buildBookHTML).join("")
      : "<div class='nobook'>Tidak ada buku yang bisa ditampilkan</div>";

  // rak selesai
  const completeBookList = list.filter((book) => book.isComplete);
  document.getElementById("completeBookList").innerHTML =
    completeBookList.length
      ? completeBookList.map(buildBookHTML).join("")
      : "<div class='nobook'>Tidak ada buku yang bisa ditampilkan</div>";
}

// Update semua rak (dengan filter search kalau ada)
function updateNodes() {
  const searchInput = document.getElementById("searchBookTitle");
  const query = searchInput ? searchInput.value.toLowerCase() : "";
  let bookList = JSON.parse(localStorage.getItem("bookList")) || [];

  let filteredList = query
    ? bookList.filter((b) => b.title.toLowerCase().includes(query))
    : bookList;

  renderBooks(filteredList);
}

// Inisialisasi
updateNodes();

// Event Listener
document.getElementById("bookForm").addEventListener("submit", (e) => {
  e.preventDefault();
  tambahBuku();
  updateNodes();
});

document.getElementById("bookEditForm").addEventListener("submit", (e) => {
  e.preventDefault();
  editBuku();
  updateNodes();
});

// Search 
document.getElementById("searchBook").addEventListener("submit", (e) => {
  e.preventDefault();
  updateNodes();
});

