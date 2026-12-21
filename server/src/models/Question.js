import mongoose from "mongoose";

export const QUESTION_CATEGORIES = [
  "behavioral",
  "coding",
  "system-design",
  "culture",
  "other",
];

const questionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      default: null,
    },
    category: {
      type: String,
      enum: {
        values: QUESTION_CATEGORIES,
        message: "Invalid question category.",
      },
      required: [true, "Category is required."],
    },
    prompt: {
      type: String,
      required: [true, "Question prompt is required."],
      trim: true,
      maxlength: [2000, "Prompt is too long."],
    },
    answer: {
      type: String,
      trim: true,
      maxlength: [8000, "Answer is too long."],
      default: "",
    },
    score: {
      type: Number,
      min: [1, "Score must be at least 1."],
      max: [5, "Score cannot exceed 5."],
      default: null,
    },
    practicedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const Question = mongoose.model("Question", questionSchema);
