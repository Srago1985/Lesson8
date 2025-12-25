const library = [];
const isbn = document.getElementById('isbn');
const title = document.getElementById('title');
const author = document.getElementById('author');
const year = document.getElementById('year');
const result = document.getElementById('result');
const addBook = document.getElementById('addBook');
const stats = document.getElementById('stats');
const statsParagraph = document.createElement('p');
stats.appendChild(statsParagraph);

addBook.onclick = function () {
    if (findBook(library, isbn.value) === -1) {
        const book = new Book(isbn.value, title.value, author.value, year.value);
        library.push(book);
        const li = document.createElement('li');
        const buttonDel = createButtonDel();
        buttonDel.addEventListener('click', function (e) {
                const index = findBook(library, book.isbn);
                library.splice(index, 1);
                showStats();
            }
        )
        li.append(book.toString(), buttonDel);
        result.appendChild(li);
    } else {
        alert(`Book with isbn = ${isbn.value} exists`);
    }
    isbn.value = title.value = author.value = year.value = '';
    showStats();
}


function showStats() {
    if (library.length === 0) {
        statsParagraph.innerText = 'No books in the library';
        return;
    }
    const years = library.map(book => book.year);
    const totalBooks = library.length;
    const avgYear = years.reduce((acc, y) => acc + y, 0) / totalBooks;
    const minYear = years.reduce((acc, y) => y < acc ? y : acc, years[0]);
    const maxYear = years.reduce((acc, y) => y > acc ? y : acc, years[0]);
    statsParagraph.innerText = `Total books: ${totalBooks}; Average year: ${avgYear.toFixed(2)}; Min year: ${minYear}; Max year: ${maxYear}`;
}

function findBook(library, isbn) {
    for (let i = 0; i < library.length; i++) {
        if (library[i].isbn === isbn) {
            return i;
        }
    }
    return -1;
}

function Book(isbn, title, author, year) {
    this.isbn = isbn;
    this.title = title;
    this.author = author;
    this.year = +year;
    this.toString = function () {
        return `ISBN: ${this.isbn}; Title: ${this.title}; Author: ${this.author}; Year of publication: ${this.year};`
    }
}