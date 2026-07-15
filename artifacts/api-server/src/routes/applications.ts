import { Router } from "express";
import { db, applicationsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { insertApplicationSchema } from "@workspace/db";

const router = Router();

// GET /applications — list all submissions
router.get("/applications", async (req, res) => {
  const applications = await db
    .select()
    .from(applicationsTable)
    .orderBy(applicationsTable.createdAt);
  res.json(applications.reverse());
});

// POST /applications — submit a new application
router.post("/applications", async (req, res) => {
  const parsed = insertApplicationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid submission data" });
    return;
  }
  const [application] = await db
    .insert(applicationsTable)
    .values(parsed.data)
    .returning();
  res.status(201).json(application);
});

// DELETE /applications/:id — delete a submission
router.delete("/applications/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const [deleted] = await db
    .delete(applicationsTable)
    .where(eq(applicationsTable.id, id))
    .returning();
  if (!deleted) {
    res.status(404).json({ error: "Application not found" });
    return;
  }
  res.json(deleted);
});

export default router;
