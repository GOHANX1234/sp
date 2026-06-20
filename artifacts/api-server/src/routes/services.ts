import { Router, type IRouter } from "express";
import { db, servicesTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/services", async (_req, res): Promise<void> => {
  const rows = await db.select().from(servicesTable).orderBy(servicesTable.name);
  res.json(rows.map(toServiceResponse));
});

function toServiceResponse(row: typeof servicesTable.$inferSelect) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    icon: row.icon,
    duration: row.duration,
    category: row.category,
    isPremium: row.isPremium,
  };
}

export default router;
