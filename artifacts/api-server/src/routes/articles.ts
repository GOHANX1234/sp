import { Router, type IRouter } from "express";
import { db, articlesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  ListArticlesQueryParams,
  CreateArticleBody,
  GetArticleParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/articles", async (req, res): Promise<void> => {
  const query = ListArticlesQueryParams.safeParse(req.query);
  let rows = await db.select().from(articlesTable).orderBy(desc(articlesTable.publishedAt));
  if (query.success && query.data.category) {
    rows = rows.filter((a) => a.category === query.data.category);
  }
  if (query.success && query.data.limit) {
    rows = rows.slice(0, query.data.limit);
  }
  res.json(rows.map(toArticleResponse));
});

router.get("/articles/featured", async (_req, res): Promise<void> => {
  const rows = await db.select().from(articlesTable).where(eq(articlesTable.featured, true)).orderBy(desc(articlesTable.publishedAt));
  res.json(rows.map(toArticleResponse));
});

router.post("/articles", async (req, res): Promise<void> => {
  const parsed = CreateArticleBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.insert(articlesTable).values({
    ...parsed.data,
    featured: parsed.data.featured ?? false,
    tags: parsed.data.tags ?? [],
  }).returning();
  res.status(201).json(toArticleResponse(row));
});

router.get("/articles/:id", async (req, res): Promise<void> => {
  const params = GetArticleParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const [row] = await db.select().from(articlesTable).where(eq(articlesTable.id, id));
  if (!row) {
    res.status(404).json({ error: "Article not found" });
    return;
  }
  res.json(toArticleResponse(row));
});

function toArticleResponse(row: typeof articlesTable.$inferSelect) {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary,
    content: row.content,
    category: row.category,
    imageUrl: row.imageUrl,
    author: row.author,
    publishedAt: row.publishedAt.toISOString(),
    featured: row.featured,
    readingMinutes: row.readingMinutes,
    tags: row.tags ?? [],
  };
}

export default router;
