const Book = require('../models/Book');
const User = require('../models/User');

class LibraryService {
	constructor() {
		// store books by id
		this.books = new Map();
		// store users by id
		this.users = new Map();
	}

	addBook(book) {
		const existing = this.books.get(book.id);
		if (existing) {
			existing.copies += book.copies || 1;
		} else {
			this.books.set(
				book.id,
				new Book(book.id, book.title, book.author, book.copies || 1)
			);
		}
	}

	listBooks() {
		return Array.from(this.books.values()).map(b => b.toJSON());
	}

	getOrCreateUser(userId, name = 'Anonymous') {
		let user = this.users.get(userId);
		if (!user) {
			user = new User(userId, name);
			this.users.set(userId, user);
		}
		return user;
	}

	borrowBook(userId, bookId) {
		const book = this.books.get(bookId);
		if (!book) throw new Error('Book not found');
		const user = this.getOrCreateUser(userId);
		if (user.hasBorrowed(bookId)) throw new Error('User already borrowed this book');
		if (!user.canBorrow()) throw new Error('User reached borrowing limit');

		// remove one copy from library
		book.copies -= 1;
		if (book.copies <= 0) {
			this.books.delete(bookId);
		}

		user.borrow(bookId);
		return true;
	}

	returnBook(userId, bookId) {
		const user = this.users.get(userId);
		if (!user || !user.hasBorrowed(bookId)) throw new Error('User did not borrow this book');
		user.return(bookId);

		const book = this.books.get(bookId);
		if (book) {
			book.copies += 1;
		} else {
			// when a book was exhausted and removed, we re-add with minimal metadata
			this.books.set(bookId, new Book(bookId, 'Unknown', 'Unknown', 1));
		}
	}
}

module.exports = LibraryService;
