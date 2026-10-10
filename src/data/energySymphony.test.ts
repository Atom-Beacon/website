import { describe, expect, it } from "vitest";
import { symphonyLessons } from "./energySymphony";

describe("Energy Symphony series", () => {
  it("contains three complete lessons with unique routes", () => {
    expect(symphonyLessons).toHaveLength(3);
    expect(new Set(symphonyLessons.map(lesson => lesson.slug)).size).toBe(3);
    for (const lesson of symphonyLessons) {
      expect(lesson.sections.length).toBeGreaterThanOrEqual(6);
      expect(lesson.sections.flatMap(section => section.paragraphs).join(" ").split(/\s+/).length).toBeGreaterThan(650);
      expect(lesson.example.answer.length).toBeGreaterThan(50);
    }
  });
  it("maps every numbered citation to a source", () => {
    for (const lesson of symphonyLessons) {
      const text = lesson.sections.flatMap(section => section.paragraphs).join(" ");
      for (const match of text.matchAll(/\[(\d+)\]/g)) {
        expect(Number(match[1])).toBeGreaterThan(0);
        expect(Number(match[1])).toBeLessThanOrEqual(lesson.sources.length);
      }
      for (const source of lesson.sources) expect(new URL(source.url).protocol).toBe("https:");
    }
  });
});