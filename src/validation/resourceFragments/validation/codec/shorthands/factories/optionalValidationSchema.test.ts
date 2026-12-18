import { describe, expect, it } from "bun:test";

import z from "zod";

import type { WorkflowStepInputPromptValidatorTypeType } from "../../../../../../constants/enums/workflowStep/inputPromptValidatorType.js";
import { inputPromptValidatorTypeToOptionalSchemaDataMapper } from "../../../../validator/codec/shorthands/inputPromptValidator.js";
import { createOptionalValidationSchema } from "./optionalValidationSchema.js";

const testCasesForCreateFolderWithContentsSchema = [
  {
    testInput: {
      data: {
        schema: {
          validatorOptions: inputPromptValidatorTypeToOptionalSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "optional",
          validator: {
            type: "boolean",
          },
        },
      },
      testCaseDescription: "optional input prompt schema validators and boolean validator input",
    },
    testOutcome: {
      testBehaviourDescription: "should succeed",
      data: {
        result: true,
      },
    },
  },
  {
    testInput: {
      data: {
        schema: {
          validatorOptions: inputPromptValidatorTypeToOptionalSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "optional",
          validator: "boolean",
        },
      },
      testCaseDescription:
        "optional input prompt schema validators and boolean shorthand validator input",
    },
    testOutcome: {
      testBehaviourDescription: "should succeed",
      data: {
        result: true,
      },
    },
  },
  {
    testInput: {
      data: {
        schema: {
          validatorOptions: inputPromptValidatorTypeToOptionalSchemaDataMapper,
          defaultShorthand: "number",
        },
        input: {
          type: "optional",
          validator: {
            type: "number",
          },
        },
      },
      testCaseDescription: "optional input prompt schema validators and number validator input",
    },
    testOutcome: {
      testBehaviourDescription: "should succeed",
      data: {
        result: true,
      },
    },
  },
  {
    testInput: {
      data: {
        schema: {
          validatorOptions: inputPromptValidatorTypeToOptionalSchemaDataMapper,
          defaultShorthand: "number",
        },
        input: {
          type: "optional",
          validator: "number",
        },
      },
      testCaseDescription:
        "optional input prompt schema validators and number shorthand validator input",
    },
    testOutcome: {
      testBehaviourDescription: "should succeed",
      data: {
        result: true,
      },
    },
  },
  {
    testInput: {
      data: {
        schema: {
          validatorOptions: inputPromptValidatorTypeToOptionalSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "optional",
          validator: {
            type: "string",
          },
        },
      },
      testCaseDescription: "optional input prompt schema validators and string validator input",
    },
    testOutcome: {
      testBehaviourDescription: "should succeed",
      data: {
        result: true,
      },
    },
  },
  {
    testInput: {
      data: {
        schema: {
          validatorOptions: inputPromptValidatorTypeToOptionalSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "optional",
          validator: "string",
        },
      },
      testCaseDescription:
        "optional input prompt schema validators and string shorthand validator input",
    },
    testOutcome: {
      testBehaviourDescription: "should succeed",
      data: {
        result: true,
      },
    },
  },
] satisfies {
  testInput: {
    data: {
      schema: {
        validatorOptions: Record<
          WorkflowStepInputPromptValidatorTypeType,
          {
            schema: z.ZodObject<{ type: z.ZodLiteral }>;
            shorthandSchema?: z.ZodLiteral<WorkflowStepInputPromptValidatorTypeType>;
          }
        >;
        defaultShorthand: WorkflowStepInputPromptValidatorTypeType;
      };
      input: z.input<ReturnType<typeof createOptionalValidationSchema>>;
    };
    testCaseDescription: string;
  };
  testOutcome: {
    testBehaviourDescription: string;
    data: {
      result: boolean;
    };
  };
}[];

describe("createOptionalValidationSchema", () => {
  for (const { testInput, testOutcome } of testCasesForCreateFolderWithContentsSchema) {
    it(`for ${testInput.testCaseDescription} parsing should ${testOutcome.testBehaviourDescription}`, async () => {
      const OptionalValidationSchema = createOptionalValidationSchema(
        testInput.data.schema.validatorOptions,
        {
          defaultShorthand: testInput.data.schema.defaultShorthand,
        },
      );
      const parsingResult = OptionalValidationSchema.safeParse(testInput.data.input);
      expect(parsingResult.success).toBe(testOutcome.data.result);
    });
  }
});
