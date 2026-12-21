import mongoose from "mongoose";

export const COMPANY_STATUSES = [
  "researching",
  "applied",
  "interviewing",
  "offer",
  "rejected",
  "archived",
];

const companySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, "Company name is required."],
      trim: true,
      maxlength: [120, "Company name is too long."],
    },
    role: {
      type: String,
      required: [true, "Role is required."],
      trim: true,
      maxlength: [120, "Role is too long."],
    },
    status: {
      type: String,
      enum: {
        values: COMPANY_STATUSES,
        message: "Invalid company status.",
      },
      default: "researching",
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [4000, "Notes are too long."],
      default: "",
    },
    interviewDate: {
      type: Date,
      default: null,
    },
    followUpDate: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

companySchema.index({ user: 1, name: 1, role: 1 });

export const Company = mongoose.model("Company", companySchema);
