import { Router, type IRouter } from "express";
import { db, appointmentsTable, doctorsTable } from "@workspace/db";
import { count } from "drizzle-orm";

const router: IRouter = Router();

router.get("/stats/overview", async (_req, res): Promise<void> => {
  const [appointmentCount] = await db.select({ count: count() }).from(appointmentsTable);
  const [doctorCount] = await db.select({ count: count() }).from(doctorsTable);
  res.json({
    totalPatients: 12847,
    totalDoctors: doctorCount?.count ?? 0,
    yearsOfExperience: 25,
    satisfactionRate: 98.5,
    totalAppointments: appointmentCount?.count ?? 0,
  });
});

export default router;
