import { describe, expect, it } from "vitest";
import { validateUsername } from "@/lib/storage/username";

describe("username validation", () => {
  it("accepts 3 to 20 characters", () => {
    expect(validateUsername("abc").ok).toBe(true);
    expect(validateUsername("a".repeat(20)).ok).toBe(true);
    expect(validateUsername("  shaxmatchi  ").value).toBe("shaxmatchi");
  });

  it("rejects empty and too long names", () => {
    expect(validateUsername("").ok).toBe(false);
    expect(validateUsername("ab").ok).toBe(false);
    expect(validateUsername("a".repeat(21)).ok).toBe(false);
  });

  it("rejects unsupported characters", () => {
    expect(validateUsername("bad!").ok).toBe(false);
    expect(validateUsername("<script>").ok).toBe(false);
  });
});