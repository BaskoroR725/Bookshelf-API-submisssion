const { nanoid } = require('nanoid');
const books = require('./books');

// Menambahkan buku
const addBookHandler = (req, res) => {
  try {
    const {
      name, year, author, summary, publisher, pageCount, readPage, reading,
    } = req.body;

    if (!name || name === undefined) {
      return res.status(400).json({
        status: 'fail',
        message: 'Gagal menambahkan buku. Mohon isi nama buku',
      });
    }

    if (readPage > pageCount) {
      return res.status(400).json({
        status: 'fail',
        message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount',
      });
    }

    const id = nanoid(16);
    const insertedAt = new Date().toISOString();
    const updatedAt = insertedAt;
    const finished = pageCount === readPage;

    const newBook = {
      id, name, year, author, summary, publisher, pageCount, readPage,
      finished, reading, insertedAt, updatedAt,
    };

    books.push(newBook);

    // Pastikan buku benar-benar masuk ke array
    const isSuccess = books.filter((book) => book.id === id).length > 0;

    if (isSuccess) {
      return res.status(201).json({
        status: 'success',
        message: 'Buku berhasil ditambahkan',
        data: {
          bookId: id,
        },
      });
    }
  } catch {
    return res.status(500).json({
      status: 'error',
      message: 'Buku gagal ditambahkan',
    });
  }
};


// Tampilkan Seluruh Buku
const getAllBooksHandler = (req, res) => {
  const { name, reading, finished } = req.query;

  let filteredBooks = [...books];

  // Fitur Optional: Filter Name
  if (name) {
    filteredBooks = filteredBooks.filter((bn) =>
      bn.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  // Fitur Optional: Filter Reading
  if (reading !== undefined) {
    const isReading = reading === '1'; // true jika '1', false jika '0'
    filteredBooks = filteredBooks.filter((book) => book.reading === isReading);
  }

  // Fitur Optional: Filter Finished
  if (finished !== undefined) {
    const isFinished = finished === '1'; // true jika '1', false jika '0'
    filteredBooks = filteredBooks.filter(
      (book) => book.finished === isFinished
    );
  }

  const result = filteredBooks.map((book) => ({
    id: book.id,
    name: book.name,
    publisher: book.publisher,
  }));

  return res.status(200).json({
    status: 'success',
    data: {
      books: result,
    },
  });
};

//Menampilkan Detail Buku by id
const getBookByIdHandler = (req, res) => {
  const { bookId } = req.params;

  const book = books.find((b) => b.id === bookId);

  if (book) {
    return res.status(200).json({
      status: 'success',
      data: {
        book,
      },
    });
  }

  return res.status(404).json({
    status: 'fail',
    message: 'Buku tidak ditemukan',
  });
};

// Mengubah Data Buku
const updateBookByIdHandler = (req, res) => {
  const { bookId } = req.params;
  const {
    name, year, author, summary, publisher, pageCount, readPage, reading,
  } = req.body;

  if (!name) {
    return res.status(400).json({
      status: 'fail',
      message: 'Gagal memperbarui buku. Mohon isi nama buku',
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: 'fail',
      message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount',
    });
  }

  const index = books.findIndex((b) => b.id === bookId);

  if (index !== -1) {
    const updatedAt = new Date().toISOString();
    const finished = pageCount === readPage;

    books[index] = {
      ...books[index],
      name,
      year,
      author,
      summary,
      publisher,
      pageCount,
      readPage,
      reading,
      finished,
      updatedAt,
    };

    return res.status(200).json({
      status: 'success',
      message: 'Buku berhasil diperbarui',
    });
  }

  return res.status(404).json({
    status: 'fail',
    message: 'Gagal memperbarui buku. Id tidak ditemukan',
  });
};

// Menghapus Buku
const deleteBookByIdHandler = (req, res) => {
  const { bookId } = req.params;

  const index = books.findIndex((b) => b.id === bookId);

  if (index !== -1) {
    books.splice(index, 1);
    return res.status(200).json({
      status: 'success',
      message: 'Buku berhasil dihapus',
    });
  }

  return res.status(404).json({
    status: 'fail',
    message: 'Buku gagal dihapus. Id tidak ditemukan',
  });
};

module.exports = {
  addBookHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  updateBookByIdHandler,
  deleteBookByIdHandler,
};
