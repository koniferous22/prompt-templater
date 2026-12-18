import { describe, expect, it } from "bun:test";

import { expectTypeOf } from "expect-type";
import type z from "zod";

import {
  GitCommitHashSchema,
  NonEmptyStringSchema,
  UrlSchema,
  type GitCommitHash,
  type NonEmptyString,
  type Url,
} from "./string.js";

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

const testCasesForGitCommitHashSchema = [
  {
    testInput: "a1b2c3d4e5f6789012345678901234567890abcd",
    testOutcome: true,
  },
  {
    testInput: "a1b2c3d",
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

describe("GitCommitHashSchema = [", () => {
  for (const { testInput, testOutcome } of testCasesForGitCommitHashSchema) {
    it(`for "${testInput}" parsing should return "${testOutcome}"`, async () => {
      const parsingResult = GitCommitHashSchema.safeParse(testInput);
      expect(parsingResult.success).toBe(testOutcome);
      if (parsingResult.success) {
        expectTypeOf(parsingResult.data).toEqualTypeOf<GitCommitHash>();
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
