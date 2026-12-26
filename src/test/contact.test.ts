import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

const valid = {
  name: "Asha",
  email: "asha@example.com",
  topic: "Job opportunity",
  message: "We have an analyst role you may like.",
};

describe("contact form validation", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a bad email, an empty name and an empty message", () => {
    for (const bad of [{ email: "asha@" }, { name: "  " }, { message: "" }]) {
      expect(contactSchema.safeParse({ ...valid, ...bad }).success).toBe(false);
    }
  });
});
