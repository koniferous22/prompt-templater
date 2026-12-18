import { describe, expect, it } from "bun:test";

import z from "zod";

import type { WorkflowStepInputPromptValidatorTypeType } from "../../../../../../constants/enums/workflowStep/inputPromptValidatorType.js";
import { inputPromptValidatorTypeToRequiredSchemaDataMapper } from "../../../../validator/codec/shorthands/inputPromptValidator.js";
import { createRequiredValidationFragmentSchema } from "./requiredValidationFragmentSchema.js";

const testCasesForCreateFolderWithContentsSchema = [
  {
    testInput: {
      data: {
        schema: {
          validatorOptions: inputPromptValidatorTypeToRequiredSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "required",
          validator: {
            type: "boolean",
          },
        },
      },
      testCaseDescription: "required input prompt schema validators and boolean validator input",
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
          validatorOptions: inputPromptValidatorTypeToRequiredSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "required",
          validator: "boolean",
        },
      },
      testCaseDescription:
        "required input prompt schema validators and boolean shorthand validator input",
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
          validatorOptions: inputPromptValidatorTypeToRequiredSchemaDataMapper,
          defaultShorthand: "number",
        },
        input: {
          type: "required",
          validator: {
            type: "number",
          },
        },
      },
      testCaseDescription: "required input prompt schema validators and number validator input",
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
          validatorOptions: inputPromptValidatorTypeToRequiredSchemaDataMapper,
          defaultShorthand: "number",
        },
        input: {
          type: "required",
          validator: "number",
        },
      },
      testCaseDescription:
        "required input prompt schema validators and number shorthand validator input",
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
          validatorOptions: inputPromptValidatorTypeToRequiredSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "required",
          validator: {
            type: "string",
          },
        },
      },
      testCaseDescription: "required input prompt schema validators and string validator input",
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
          validatorOptions: inputPromptValidatorTypeToRequiredSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "required",
          validator: "string",
        },
      },
      testCaseDescription:
        "required input prompt schema validators and string shorthand validator input",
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
      input: z.input<ReturnType<typeof createRequiredValidationFragmentSchema>>;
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

describe("createRequiredValidationFragmentSchema", () => {
  for (const { testInput, testOutcome } of testCasesForCreateFolderWithContentsSchema) {
    it(`for ${testInput.testCaseDescription} parsing should ${testOutcome.testBehaviourDescription}`, async () => {
      const RequiredValidationFragmentSchema = createRequiredValidationFragmentSchema(
        testInput.data.schema.validatorOptions,
        {
          defaultShorthand: testInput.data.schema.defaultShorthand,
        },
      );
      const parsingResult = RequiredValidationFragmentSchema.safeParse(testInput.data.input);
      expect(parsingResult.success).toBe(testOutcome.data.result);
    });
  }
});
