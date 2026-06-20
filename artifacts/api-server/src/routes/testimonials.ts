import { Router, type IRouter } from "express";
import { db, testimonialsTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/testimonials", async (_req, res): Promise<void> => {
  const rows = await db.select().from(testimonialsTable).orderBy(testimonialsTable.id);
  res.json(rows.map(toTestimonialResponse));
});

function toTestimonialResponse(row: typeof testimonialsTable.$inferSelect) {
  return {
    id: row.id,
    patientName: row.patientName,
    age: row.age,
    rating: row.rating,
    comment: row.comment,
    condition: row.condition,
    date: row.date,
    avatarUrl: row.avatarUrl ?? null,
  };
}

export default router;
