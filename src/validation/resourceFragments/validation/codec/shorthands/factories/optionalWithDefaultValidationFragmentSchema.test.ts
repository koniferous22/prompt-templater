import { describe, expect, it } from "bun:test";

import z from "zod";

import type { WorkflowStepInputPromptValidatorTypeType } from "../../../../../../constants/enums/workflowStep/inputPromptValidatorType.js";
import { inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper } from "../../../../validator/codec/shorthands/inputPromptValidator.js";
import { createOptionalWithDefaultValidationFragmentSchema } from "./optionalWithDefaultValidationFragmentSchema.js";

const testCasesForCreateFolderWithContentsSchema = [
  {
    testInput: {
      data: {
        schema: {
          validatorOptions: inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "optionalWithDefault",
          validator: {
            type: "boolean",
          },
          value: true,
        },
      },
      testCaseDescription:
        "optional input prompt schema validators with default value prompt schema validators and boolean validator input",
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
          validatorOptions: inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "optionalWithDefault",
          validator: "boolean",
          value: true,
        },
      },
      testCaseDescription:
        "optional input prompt schema validators with default value prompt schema validators and boolean shorthand validator input",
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
          validatorOptions: inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
          defaultShorthand: "number",
        },
        input: {
          type: "optionalWithDefault",
          validator: {
            type: "number",
          },
          value: 5,
        },
      },
      testCaseDescription:
        "optional input prompt schema validators with default value prompt schema validators and number validator input",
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
          validatorOptions: inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
          defaultShorthand: "number",
        },
        input: {
          type: "optionalWithDefault",
          validator: "number",
          value: 5,
        },
      },
      testCaseDescription:
        "optional input prompt schema validators with default value prompt schema validators and number shorthand validator input",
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
          validatorOptions: inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "optionalWithDefault",
          validator: {
            type: "string",
          },
          value: "hello",
        },
      },
      testCaseDescription:
        "optional input prompt schema validators with default value prompt schema validators and string validator input",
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
          validatorOptions: inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
          defaultShorthand: "string",
        },
        input: {
          type: "optionalWithDefault",
          validator: "string",
          value: "hello",
        },
      },
      testCaseDescription:
        "optional input prompt schema validators with default value prompt schema validators and string shorthand validator input",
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
            defaultValueInputSchema?: z.ZodType<any>;
            defaultValueOutputSchema: z.ZodType<any>;
          }
        >;
        defaultShorthand: WorkflowStepInputPromptValidatorTypeType;
      };
      input: z.input<ReturnType<typeof createOptionalWithDefaultValidationFragmentSchema>>;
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

describe("createOptionalWithDefaultValidationFragmentSchema", () => {
  for (const { testInput, testOutcome } of testCasesForCreateFolderWithContentsSchema) {
    it(`for ${testInput.testCaseDescription} parsing should ${testOutcome.testBehaviourDescription}`, async () => {
      const OptionalWithDefaultValidationFragmentSchema =
        createOptionalWithDefaultValidationFragmentSchema(testInput.data.schema.validatorOptions, {
          defaultShorthand: testInput.data.schema.defaultShorthand,
        });
      const parsingResult = OptionalWithDefaultValidationFragmentSchema.safeParse(
        testInput.data.input,
      );
      expect(parsingResult.success).toBe(testOutcome.data.result);
    });
  }
});
