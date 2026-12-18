import { describe, expect, it } from "bun:test";

import { expectTypeOf } from "expect-type";
import type z from "zod";

import { NonEmptyStringSchema, UrlSchema, type NonEmptyString, type Url } from "./string.js";

const testCasesForNonEmptyStringSchema = [
  {
    testInput: "hello",
    testOutcome: true,
  },
  {
    testInput: "",
    testOutcome: false,
  },
] satisfies {
  testInput: z.input<typeof NonEmptyStringSchema>;
  testOutcome: boolean;
}[];

describe("NonEmptyStringSchema", () => {
  for (const { testInput, testOutcome } of testCasesForNonEmptyStringSchema) {
    it(`for "${testInput}" parsing should return "${testOutcome}"`, async () => {
      const parsingResult = NonEmptyStringSchema.safeParse(testInput);
      expect(parsingResult.success).toBe(testOutcome);
      if (parsingResult.success) {
        expectTypeOf(parsingResult.data).toEqualTypeOf<NonEmptyString>();
      }
    });
  }
});

const testCasesForUrlSchema = [
  {
    testInput: "https://www.example.com",
    testOutcome: true,
  },
  {
    testInput: "hello",
    testOutcome: false,
  },
  {
    testInput: "",
    testOutcome: false,
  },
] satisfies {
  testInput: z.input<typeof NonEmptyStringSchema>;
  testOutcome: boolean;
}[];

describe("UrlSchema", () => {
  for (const { testInput, testOutcome } of testCasesForUrlSchema) {
    it(`for "${testInput}" parsing should return "${testOutcome}"`, async () => {
      const parsingResult = UrlSchema.safeParse(testInput);
      expect(parsingResult.success).toBe(testOutcome);
      if (parsingResult.success) {
        expectTypeOf(parsingResult.data).toEqualTypeOf<Url>();
      }
    });
  }
});
