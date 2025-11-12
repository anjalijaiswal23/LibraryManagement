class Book {
	constructor(id, title, author, copies = 1) {
		this.id = id;
		this.title = title;
		this.author = author;
		this.copies = copies;
	}

	toJSON() {
		return {
			id: this.id,
			title: this.title,
			author: this.author,
			copies: this.copies,
		};
	}
}

module.exports = Book;

