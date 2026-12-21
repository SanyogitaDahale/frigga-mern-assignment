import { Router } from "express";
import { Company, COMPANY_STATUSES } from "../models/Company.js";
import { Question } from "../models/Question.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { httpError } from "../utils/httpError.js";

const router = Router();
router.use(requireAuth);

function parseCompanyBody(body) {
  const { name, role, status, notes, interviewDate, followUpDate } = body || {};
  const details = [];

  if (!name || !String(name).trim()) details.push("Company name is required.");
  if (!role || !String(role).trim()) details.push("Role is required.");
  if (status && !COMPANY_STATUSES.includes(status)) {
    details.push("Invalid status.");
  }

  return {
    details,
    data: {
      name: name?.trim(),
      role: role?.trim(),
      status: status || "researching",
      notes: notes?.trim() || "",
      interviewDate: interviewDate || null,
      followUpDate: followUpDate || null,
    },
  };
}

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { status, q } = req.query;
    const filter = { user: req.user.id };
    if (status && COMPANY_STATUSES.includes(status)) filter.status = status;
    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { role: { $regex: q, $options: "i" } },
      ];
    }

    const companies = await Company.find(filter).sort({ updatedAt: -1 });
    res.json({ companies });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const company = await Company.findOne({ _id: req.params.id, user: req.user.id });
    if (!company) throw httpError(404, "Company not found.");

    const questions = await Question.find({
      user: req.user.id,
      company: company.id,
    }).sort({ practicedAt: -1 });

    res.json({ company, questions });
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { details, data } = parseCompanyBody(req.body);
    if (details.length) throw httpError(400, "Check the form and try again.", details);

    const company = await Company.create({ ...data, user: req.user.id });
    res.status(201).json({ company });
  })
);

router.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const { details, data } = parseCompanyBody(req.body);
    if (details.length) throw httpError(400, "Check the form and try again.", details);

    const company = await Company.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      data,
      { new: true, runValidators: true }
    );
    if (!company) throw httpError(404, "Company not found.");

    res.json({ company });
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const company = await Company.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });
    if (!company) throw httpError(404, "Company not found.");

    await Question.updateMany(
      { user: req.user.id, company: company.id },
      { $set: { company: null } }
    );

    res.json({ ok: true });
  })
);

export default router;
