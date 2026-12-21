import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { COMPANY_STATUSES } from "../models/Company.js";
import { QUESTION_CATEGORIES } from "../models/Question.js";

describe("domain constants", () => {
  it("covers a full application pipeline", () => {
    assert.deepEqual(COMPANY_STATUSES, [
      "researching",
      "applied",
      "interviewing",
      "offer",
      "rejected",
      "archived",
    ]);
  });

  it("covers the practice categories the UI exposes", () => {
    assert.ok(QUESTION_CATEGORIES.includes("behavioral"));
    assert.ok(QUESTION_CATEGORIES.includes("system-design"));
    assert.equal(QUESTION_CATEGORIES.length, 5);
  });
});
