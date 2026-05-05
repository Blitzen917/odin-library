const myLibrary = [];
const newBookButton = document.getElementById('newBookButton');
const bookForm = document.getElementById('bookForm');
const closeFormBtn = document.getElementById('closeForm');

newBookButton.addEventListener('click', () => {
  bookForm.classList.add('show');
  document.getElementById('bookTitle').focus();
});

closeFormBtn.addEventListener('click', () => {
  bookForm.classList.remove('show');
  bookForm.reset();
});

// Handle form submission
bookForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const title = document.getElementById('bookTitle').value;
  const author = document.getElementById('bookAuthor').value;
  const pages = document.getElementById('pages').value;
  const read = document.getElementById('read').checked;
  
  addBookToLibrary(title, author, pages, read);
  
  // Clear form and hide it
  bookForm.reset();
  bookForm.classList.remove('show');
  
  // Refresh display
  displayBooks();
});

function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
}

Book.prototype.toggleRead = function() {
  this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
}

function removeBookFromLibrary(bookId) {
  const index = myLibrary.findIndex(book => book.id === bookId);
  if (index > -1) {
    myLibrary.splice(index, 1);
    displayBooks();
  }
}

function displayBooks() {
  const bookList = document.getElementById('bookList');
  bookList.innerHTML = '';
  
  myLibrary.forEach(book => {
    const bookCard = document.createElement('div');
    bookCard.className = 'book-card';
    bookCard.setAttribute('data-id', book.id);
    
    bookCard.innerHTML = `
      <div class="book-info">
        <h3>${book.title}</h3>
        <p class="author">by ${book.author}</p>
        <p class="pages">${book.pages} pages</p>
        <p class="read-status">${book.read ? '✓ Read' : '✗ Not Read'}</p>
      </div>
      <div class="book-buttons">
        <button class="toggle-read-btn" data-id="${book.id}">Toggle Read</button>
        <button class="remove-btn" data-id="${book.id}">Remove</button>
      </div>
    `;
    
    bookList.appendChild(bookCard);
  });
  
  // Add event listeners to dynamically created buttons
  document.querySelectorAll('.toggle-read-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const bookId = e.target.getAttribute('data-id');
      const book = myLibrary.find(b => b.id === bookId);
      if (book) {
        book.toggleRead();
        displayBooks();
      }
    });
  });
  
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const bookId = e.target.getAttribute('data-id');
      removeBookFromLibrary(bookId);
    });
  });
}

// Add sample books
addBookToLibrary('The Great Gatsby', 'F. Scott Fitzgerald', 180, true);
addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 281, true);
addBookToLibrary('1984', 'George Orwell', 328, false);

// Display initial books
displayBooks();