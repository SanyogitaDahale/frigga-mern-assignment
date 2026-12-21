import { Router } from "express";
import { Question, QUESTION_CATEGORIES } from "../models/Question.js";
import { Company } from "../models/Company.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { httpError } from "../utils/httpError.js";

const router = Router();
router.use(requireAuth);

async function parseQuestionBody(body, userId) {
  const { company, category, prompt, answer, score, practicedAt } = body || {};
  const details = [];

  if (!prompt || !String(prompt).trim()) details.push("Question prompt is required.");
  if (!category || !QUESTION_CATEGORIES.includes(category)) {
    details.push("Pick a valid category.");
  }
  if (score != null && score !== "" && (Number(score) < 1 || Number(score) > 5)) {
    details.push("Score must be between 1 and 5.");
  }

  let companyId = null;
  if (company) {
    const owned = await Company.findOne({ _id: company, user: userId });
    if (!owned) details.push("Company not found.");
    else companyId = owned.id;
  }

  return {
    details,
    data: {
      company: companyId,
      category,
      prompt: prompt?.trim(),
      answer: answer?.trim() || "",
      score: score === "" || score == null ? null : Number(score),
      practicedAt: practicedAt || new Date(),
    },
  };
}

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { category, company, minScore } = req.query;
    const filter = { user: req.user.id };
    if (category && QUESTION_CATEGORIES.includes(category)) filter.category = category;
    if (company) filter.company = company;
    if (minScore) filter.score = { $gte: Number(minScore) };

    const questions = await Question.find(filter)
      .populate("company", "name role")
      .sort({ practicedAt: -1 });

    res.json({ questions });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const question = await Question.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("company", "name role");
    if (!question) throw httpError(404, "Question not found.");
    res.json({ question });
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { details, data } = await parseQuestionBody(req.body, req.user.id);
    if (details.length) throw httpError(400, "Check the form and try again.", details);

    const question = await Question.create({ ...data, user: req.user.id });
    await question.populate("company", "name role");
    res.status(201).json({ question });
  })
);

router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { details, data } = await parseQuestionBody(req.body, req.user.id);
    if (details.length) throw httpError(400, "Check the form and try again.", details);

    const question = await Question.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      data,
      { new: true, runValidators: true }
    ).populate("company", "name role");
    if (!question) throw httpError(404, "Question not found.");

    res.json({ question });
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const question = await Question.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!question) throw httpError(404, "Question not found.");
    res.json({ ok: true });
  })
);

export default router;
