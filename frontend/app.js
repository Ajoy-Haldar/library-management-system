const API_URL = "http://localhost:8080/api/books";

const booksTable = document.getElementById("booksTable");
const form = document.getElementById("bookForm");
const msg = document.getElementById("formMessage");
const refreshBtn = document.getElementById("refreshBtn");
const apiStatus = document.getElementById("apiStatus");

async function loadBooks() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to load");
    const books = await res.json();
    renderBooks(books);
    apiStatus.textContent = "API: connected";
    apiStatus.style.color = "#16a34a";
  } catch (err) {
    apiStatus.textContent = "API: offline";
    apiStatus.style.color = "#dc2626";
  }
}

function renderBooks(books) {
  booksTable.innerHTML = "";
  books.forEach((b) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${b.id}</td>
      <td>${b.title}</td>
      <td>${b.author}</td>
      <td>${b.isbn}</td>
      <td>${b.totalCopies}</td>
      <td>${b.availableCopies}</td>
    `;
    booksTable.appendChild(row);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "";

  const payload = {
    title: document.getElementById("title").value.trim(),
    author: document.getElementById("author").value.trim(),
    isbn: document.getElementById("isbn").value.trim(),
    totalCopies: Number(document.getElementById("totalCopies").value),
    availableCopies: Number(document.getElementById("availableCopies").value),
  };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to save");
    msg.textContent = "Book added successfully!";
    msg.className = "hint good";
    form.reset();
    loadBooks();
  } catch (err) {
    msg.textContent = "Failed to add book. Check API.";
    msg.className = "hint bad";
  }
});

refreshBtn.addEventListener("click", loadBooks);

loadBooks();
