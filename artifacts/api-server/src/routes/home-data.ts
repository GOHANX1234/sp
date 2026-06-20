import { Router, type IRouter } from "express";
import { db, articlesTable, doctorsTable, servicesTable, testimonialsTable, appointmentsTable } from "@workspace/db";
import { eq, desc, count } from "drizzle-orm";

const router: IRouter = Router();

router.get("/home-data", async (_req, res): Promise<void> => {
  const [featured, services, doctors, testimonials, appointmentCount, doctorCount] = await Promise.all([
    db.select().from(articlesTable).where(eq(articlesTable.featured, true)).orderBy(desc(articlesTable.publishedAt)).limit(3),
    db.select().from(servicesTable).orderBy(servicesTable.name).limit(6),
    db.select().from(doctorsTable).orderBy(doctorsTable.name).limit(3),
    db.select().from(testimonialsTable).orderBy(testimonialsTable.id).limit(3),
    db.select({ count: count() }).from(appointmentsTable),
    db.select({ count: count() }).from(doctorsTable),
  ]);

  res.json({
    stats: {
      totalPatients: 12847,
      totalDoctors: doctorCount[0]?.count ?? 0,
      yearsOfExperience: 25,
      satisfactionRate: 98.5,
      totalAppointments: appointmentCount[0]?.count ?? 0,
    },
    featuredArticles: featured.map((a) => ({
      id: a.id, title: a.title, summary: a.summary, content: a.content,
      category: a.category, imageUrl: a.imageUrl, author: a.author,
      publishedAt: a.publishedAt.toISOString(), featured: a.featured,
      readingMinutes: a.readingMinutes, tags: a.tags ?? [],
    })),
    services: services.map((s) => ({
      id: s.id, name: s.name, description: s.description, icon: s.icon,
      duration: s.duration, category: s.category, isPremium: s.isPremium,
    })),
    doctors: doctors.map((d) => ({
      id: d.id, name: d.name, specialty: d.specialty, bio: d.bio,
      imageUrl: d.imageUrl, yearsExperience: d.yearsExperience, rating: d.rating,
      qualifications: d.qualifications ?? [], availableDays: d.availableDays ?? [],
    })),
    testimonials: testimonials.map((t) => ({
      id: t.id, patientName: t.patientName, age: t.age, rating: t.rating,
      comment: t.comment, condition: t.condition, date: t.date, avatarUrl: t.avatarUrl ?? null,
    })),
  });
});

export default router;
