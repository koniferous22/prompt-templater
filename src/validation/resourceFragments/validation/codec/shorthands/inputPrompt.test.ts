import { describe, expect, it } from "bun:test";

import type z from "zod";

import { InputPromptValidationSchema } from "./inputPrompt.js";

const testCasesForInputPromptValidationSchema = [
  {
    testInput: {
      data: {
        type: "optional",
        validator: "boolean",
      },
      testCaseDescription: 'shorthand "optional" validation',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "optional",
          validator: {
            type: "boolean",
          },
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        type: "optional",
        validator: {
          type: "boolean",
        },
      },
      testCaseDescription: 'full "optional" validation',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "optional",
          validator: {
            type: "boolean",
          },
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        type: "required",
        validator: "boolean",
      },
      testCaseDescription: 'shorthand "required" validation',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "required",
          validator: {
            type: "boolean",
          },
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        type: "required",
        validator: {
          type: "boolean",
        },
      },
      testCaseDescription: 'full "required" validation',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "required",
          validator: {
            type: "boolean",
          },
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        type: "optionalWithDefault",
        validator: "boolean",
        value: true,
      },
      testCaseDescription: 'shorthand "optionalWithDefault" validation',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "optionalWithDefault",
          validator: {
            type: "boolean",
          },
          value: true,
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        type: "optionalWithDefault",
        validator: {
          type: "boolean",
        },
        value: true,
      },
      testCaseDescription: 'full "optionalWithDefault" validation',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "optionalWithDefault",
          validator: {
            type: "boolean",
          },
          value: true,
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
] satisfies {
  testInput: {
    data: z.input<typeof InputPromptValidationSchema>;
    testCaseDescription: string;
  };
  testOutcome: {
    data:
      | {
          result: true;
          parsedValue: z.output<typeof InputPromptValidationSchema>;
        }
      | {
          result: false;
        };
    testBehaviourDescription: string;
  };
}[];

describe("InputPromptValidationSchema", () => {
  for (const { testInput, testOutcome } of testCasesForInputPromptValidationSchema) {
    it(`for ${testInput.testCaseDescription} it ${testOutcome.testBehaviourDescription}`, async () => {
      const parsingResult = InputPromptValidationSchema.safeParse(testInput.data);
      expect(parsingResult.success).toBe(testOutcome.data.result);
      if (testOutcome.data.result) {
        expect(parsingResult.data).toEqual(testOutcome.data.parsedValue);
      }
    });
  }
});
