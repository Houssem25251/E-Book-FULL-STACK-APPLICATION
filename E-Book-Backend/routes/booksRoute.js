import { books, saved, favorites } from '../schema.js';
import { db } from '../db.js';
import express from 'express';
import { and, eq } from 'drizzle-orm';
import { authentificate } from '../middleware/authentificate.js';

export const booksRouter = express.Router();

// GET /api/books — every book
booksRouter.get('/', async (req, res) => {
  const all = await db.select().from(books);
  res.json(all);
});

// Build GET (list) / POST (add) / DELETE (remove) for a join table (favorites or saved),
// all scoped to the logged-in user.
function collectionRoutes(table, name) {
  booksRouter.get(`/${name}`, authentificate, async (req, res) => {
    const rows = await db
      .select()
      .from(books)
      .innerJoin(table, eq(table.book_id, books.id))
      .where(eq(table.user_id, req.user.id));
    res.json(rows.map((r) => r.books));
  });

  booksRouter.post(`/${name}/:bookId`, authentificate, async (req, res) => {
    const bookId = Number(req.params.bookId);
    const exists = await db
      .select()
      .from(table)
      .where(and(eq(table.user_id, req.user.id), eq(table.book_id, bookId)));
    if (exists.length === 0) {
      await db.insert(table).values({ user_id: req.user.id, book_id: bookId });
    }
    res.json({ ok: true });
  });

  booksRouter.delete(`/${name}/:bookId`, authentificate, async (req, res) => {
    const bookId = Number(req.params.bookId);
    await db.delete(table).where(and(eq(table.user_id, req.user.id), eq(table.book_id, bookId)));
    res.json({ ok: true });
  });
}

collectionRoutes(favorites, 'favorites');
collectionRoutes(saved, 'saved');
