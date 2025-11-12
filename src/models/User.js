class User {
	constructor(id, name) {
		this.id = id;
		this.name = name;
		// track borrowed book ids (only one copy per user per book allowed)
		this.borrowed = new Set();
	}

	canBorrow() {
		return this.borrowed.size < 2;
	}

	hasBorrowed(bookId) {
		return this.borrowed.has(bookId);
	}

	borrow(bookId) {
		if (this.hasBorrowed(bookId)) throw new Error('User already borrowed this book');
		if (!this.canBorrow()) throw new Error('User reached borrowing limit');
		this.borrowed.add(bookId);
	}

	return(bookId) {
		this.borrowed.delete(bookId);
	}

	getBorrowed() {
		return Array.from(this.borrowed);
	}
}

module.exports = User;

