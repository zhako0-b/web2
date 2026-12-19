const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { sendJson, parseBody, HttpError } = require('./utils');
const { validateFull, validatePartial } = require('./validate');

const BASE_PATH = '/api/books';

async function findBook(id) {
  const books = await readAll();
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) throw new HttpError(404, 'Book not found');
  return { books, index };
}

async function readValidBody(req, validator) {
  const body = await parseBody(req);
  const { errors, data } = validator(body);
  if (errors.length > 0) throw new HttpError(400, 'Validation failed', errors);
  return data;
}

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Orynbasar Zharkynbek',
      group: 'SE-2532',
      variant: 1,
      resource: 'books',
      endpoints: [
        'GET /',
        'GET /api/books?author=<name>',
        'GET /api/books/:id',
        'POST /api/books',
        'PUT /api/books/:id',
        'PATCH /api/books/:id',
        'DELETE /api/books/:id',
      ],
    },
  });
}

async function listBooks(req, res, { url }) {
  let books = await readAll();
  const author = url.searchParams.get('author');
  if (author !== null) {
    books = books.filter((book) => book.author.toLowerCase() === author.toLowerCase());
  }
  sendJson(res, 200, { count: books.length, data: books });
}

async function getBook(req, res, { id }) {
  const { books, index } = await findBook(id);
  sendJson(res, 200, { data: books[index] });
}

async function createBook(req, res) {
  const data = await readValidBody(req, validateFull);
  const now = new Date().toISOString();
  const book = { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now };

  const books = await readAll();
  books.push(book);
  await writeAll(books);

  sendJson(res, 201, { data: book }, { Location: `${BASE_PATH}/${book.id}` });
}

async function replaceBook(req, res, { id }) {
  const { books, index } = await findBook(id);
  const data = await readValidBody(req, validateFull);
  const old = books[index];

  books[index] = {
    id: old.id,
    ...data,
    createdAt: old.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(books);
  sendJson(res, 200, { data: books[index] });
}

async function patchBook(req, res, { id }) {
  const { books, index } = await findBook(id);
  const data = await readValidBody(req, validatePartial);

  books[index] = { ...books[index], ...data, updatedAt: new Date().toISOString() };
  await writeAll(books);
  sendJson(res, 200, { data: books[index] });
}

async function deleteBook(req, res, { id }) {
  const { books, index } = await findBook(id);
  books.splice(index, 1);
  await writeAll(books);
  sendJson(res, 204);
}

module.exports = { getInfo, listBooks, getBook, createBook, replaceBook, patchBook, deleteBook };