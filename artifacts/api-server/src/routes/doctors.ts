import { Router, type IRouter } from "express";
import { db, doctorsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  ListDoctorsQueryParams,
  GetDoctorParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/doctors", async (req, res): Promise<void> => {
  const query = ListDoctorsQueryParams.safeParse(req.query);
  let rows = await db.select().from(doctorsTable).orderBy(doctorsTable.name);
  if (query.success && query.data.specialty) {
    rows = rows.filter((d) => d.specialty === query.data.specialty);
  }
  res.json(rows.map(toDoctorResponse));
});

router.get("/doctors/:id", async (req, res): Promise<void> => {
  const params = GetDoctorParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const [row] = await db.select().from(doctorsTable).where(eq(doctorsTable.id, id));
  if (!row) {
    res.status(404).json({ error: "Doctor not found" });
    return;
  }
  res.json(toDoctorResponse(row));
});

function toDoctorResponse(row: typeof doctorsTable.$inferSelect) {
  return {
    id: row.id,
    name: row.name,
    specialty: row.specialty,
    bio: row.bio,
    imageUrl: row.imageUrl,
    yearsExperience: row.yearsExperience,
    rating: row.rating,
    qualifications: row.qualifications ?? [],
    availableDays: row.availableDays ?? [],
  };
}

export default router;
