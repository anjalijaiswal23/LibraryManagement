const LibraryService = require('../src/services/LibraryService');

describe('LibraryService', () => {
	let lib;
	beforeEach(() => {
		lib = new LibraryService();
	});

	test('view empty library', () => {
		expect(lib.listBooks()).toEqual([]);
	});

	test('view list of books', () => {
		lib.addBook({ id: 'b1', title: 'Book One', author: 'A', copies: 1 });
		lib.addBook({ id: 'b2', title: 'Book Two', author: 'B', copies: 2 });
		const books = lib.listBooks();
		expect(books).toHaveLength(2);
		expect(books.find(b => b.id === 'b1').copies).toBe(1);
		expect(books.find(b => b.id === 'b2').copies).toBe(2);
	});

	test('borrow a book removes it when last copy', () => {
		lib.addBook({ id: 'b1', title: 'Book One', author: 'A', copies: 1 });
		expect(lib.listBooks()).toHaveLength(1);
		lib.borrowBook('u1', 'b1');
		expect(lib.listBooks()).toHaveLength(0);
	});

	test('borrow one copy when multiple copies available', () => {
		lib.addBook({ id: 'b1', title: 'Book One', author: 'A', copies: 2 });
		lib.borrowBook('u1', 'b1');
		const book = lib.listBooks().find(b => b.id === 'b1');
		expect(book.copies).toBe(1);
	});

	test('user cannot borrow more than 2 books', () => {
		lib.addBook({ id: 'b1', title: 'Book One', author: 'A', copies: 1 });
		lib.addBook({ id: 'b2', title: 'Book Two', author: 'B', copies: 1 });
		lib.addBook({ id: 'b3', title: 'Book Three', author: 'C', copies: 1 });
		lib.borrowBook('u1', 'b1');
		lib.borrowBook('u1', 'b2');
		expect(() => lib.borrowBook('u1', 'b3')).toThrow('User reached borrowing limit');
	});

	test('user cannot borrow same book twice', () => {
		lib.addBook({ id: 'b1', title: 'Book One', author: 'A', copies: 2 });
		lib.borrowBook('u1', 'b1');
		expect(() => lib.borrowBook('u1', 'b1')).toThrow('User already borrowed this book');
	});
});

