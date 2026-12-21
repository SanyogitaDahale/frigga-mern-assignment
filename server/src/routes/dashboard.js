import { Router } from "express";
import { Company, COMPANY_STATUSES } from "../models/Company.js";
import { Question, QUESTION_CATEGORIES } from "../models/Question.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(requireAuth);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const now = new Date();
    const soon = new Date();
    soon.setDate(soon.getDate() + 14);

    const [companies, questions, upcoming] = await Promise.all([
      Company.find({ user: userId }),
      Question.find({ user: userId }).populate("company", "name role"),
      Company.find({
        user: userId,
        followUpDate: { $gte: now, $lte: soon },
      }).sort({ followUpDate: 1 }),
    ]);

    const byStatus = Object.fromEntries(COMPANY_STATUSES.map((s) => [s, 0]));
    companies.forEach((c) => {
      byStatus[c.status] += 1;
    });

    const scored = questions.filter((q) => q.score != null);
    const averageScore = scored.length
      ? Number((scored.reduce((sum, q) => sum + q.score, 0) / scored.length).toFixed(2))
      : null;

    const byCategory = Object.fromEntries(
      QUESTION_CATEGORIES.map((c) => [c, { count: 0, avg: null }])
    );
    for (const category of QUESTION_CATEGORIES) {
      const items = scored.filter((q) => q.category === category);
      byCategory[category] = {
        count: questions.filter((q) => q.category === category).length,
        avg: items.length
          ? Number((items.reduce((sum, q) => sum + q.score, 0) / items.length).toFixed(2))
          : null,
      };
    }

    const weakSpots = QUESTION_CATEGORIES.filter(
      (c) => byCategory[c].avg != null && byCategory[c].avg <= 3
    );

    res.json({
      totals: {
        companies: companies.length,
        questions: questions.length,
        averageScore,
      },
      byStatus,
      byCategory,
      weakSpots,
      upcomingFollowUps: upcoming,
      recentPractice: questions
        .sort((a, b) => new Date(b.practicedAt) - new Date(a.practicedAt))
        .slice(0, 6),
    });
  })
);

export default router;
