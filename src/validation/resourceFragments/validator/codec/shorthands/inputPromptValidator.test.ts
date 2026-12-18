import { describe, expect, it } from "bun:test";

import z from "zod";

import {
  WorkflowStepInputPromptValidatorType,
  type WorkflowStepInputPromptValidatorTypeType,
} from "../../../../../constants/enums/workflowStep/inputPromptValidatorType.js";
import { FileExtensionSchema } from "../../../../path/customTypes/fileExtension.js";
import {
  inputPromptValidatorTypeToOptionalSchemaDataMapper,
  inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
  inputPromptValidatorTypeToRequiredSchemaDataMapper,
} from "./inputPromptValidator.js";

const testCasesForInputPromptValidatorTypeToRequiredSchemaDataMapper = [
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.Boolean,
        inputData: {
          type: "boolean",
        },
      },
      testCaseDescription: '"type": "boolean" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "boolean",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.GitCommitHash,
        inputData: {
          type: "gitCommitHash",
        },
      },
      testCaseDescription: '"type": "gitCommitHash" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "gitCommitHash",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.Number,
        inputData: {
          type: "number",
        },
      },
      testCaseDescription: '"type": "number" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "number",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.PathWithExtension,
        inputData: {
          type: "pathWithExtension",
          extension: "json",
        },
      },
      testCaseDescription: '"type": "pathWithExtension" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "pathWithExtension",
          extension: FileExtensionSchema.parse("json"),
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.String,
        inputData: {
          type: "string",
        },
      },
      testCaseDescription: '"type": "string" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "string",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.Url,
        inputData: {
          type: "url",
        },
      },
      testCaseDescription: '"type": "url" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "url",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
] satisfies {
  testInput: {
    data: {
      validatorType: WorkflowStepInputPromptValidatorTypeType;
      inputData: any;
    };
    testCaseDescription: string;
  };
  testOutcome: {
    data:
      | {
          result: true;
          parsedValue: z.output<
            (typeof inputPromptValidatorTypeToRequiredSchemaDataMapper)[keyof typeof inputPromptValidatorTypeToRequiredSchemaDataMapper]["schema"]
          >;
        }
      | {
          result: false;
        };
    testBehaviourDescription: string;
  };
}[];

describe("inputPromptValidatorTypeToRequiredSchemaDataMapper", () => {
  for (const {
    testInput,
    testOutcome,
  } of testCasesForInputPromptValidatorTypeToRequiredSchemaDataMapper) {
    it(`for ${testInput.testCaseDescription} it ${testOutcome.testBehaviourDescription}`, async () => {
      const parsingResult = inputPromptValidatorTypeToRequiredSchemaDataMapper[
        testInput.data.validatorType
      ].schema.safeParse(testInput.data.inputData);
      expect(parsingResult.success).toBe(testOutcome.data.result);
      if (testOutcome.data.result) {
        expect(parsingResult.data).toEqual(testOutcome.data.parsedValue);
      }
    });
  }
});

const testCasesForInputPromptValidatorTypeToOptionalSchemaDataMapper = [
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.Boolean,
        inputData: {
          type: "boolean",
        },
      },
      testCaseDescription: '"type": "boolean" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "boolean",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.GitCommitHash,
        inputData: {
          type: "gitCommitHash",
        },
      },
      testCaseDescription: '"type": "gitCommitHash" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "gitCommitHash",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.Number,
        inputData: {
          type: "number",
        },
      },
      testCaseDescription: '"type": "number" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "number",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.PathWithExtension,
        inputData: {
          type: "pathWithExtension",
          extension: "json",
        },
      },
      testCaseDescription: '"type": "pathWithExtension" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "pathWithExtension",
          extension: FileExtensionSchema.parse("json"),
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.String,
        inputData: {
          type: "string",
        },
      },
      testCaseDescription: '"type": "string" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "string",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.Url,
        inputData: {
          type: "url",
        },
      },
      testCaseDescription: '"type": "url" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "url",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
] satisfies {
  testInput: {
    data: {
      validatorType: WorkflowStepInputPromptValidatorTypeType;
      inputData: any;
    };
    testCaseDescription: string;
  };
  testOutcome: {
    data:
      | {
          result: true;
          parsedValue: z.output<
            (typeof inputPromptValidatorTypeToOptionalSchemaDataMapper)[keyof typeof inputPromptValidatorTypeToOptionalSchemaDataMapper]["schema"]
          >;
        }
      | {
          result: false;
        };
    testBehaviourDescription: string;
  };
}[];

describe("inputPromptValidatorTypeToOptionalSchemaDataMapper", () => {
  for (const {
    testInput,
    testOutcome,
  } of testCasesForInputPromptValidatorTypeToOptionalSchemaDataMapper) {
    it(`for ${testInput.testCaseDescription} it ${testOutcome.testBehaviourDescription}`, async () => {
      const parsingResult = inputPromptValidatorTypeToOptionalSchemaDataMapper[
        testInput.data.validatorType
      ].schema.safeParse(testInput.data.inputData);
      expect(parsingResult.success).toBe(testOutcome.data.result);
      if (testOutcome.data.result) {
        expect(parsingResult.data).toEqual(testOutcome.data.parsedValue);
      }
    });
  }
});

const testCasesForInputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper = [
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.Boolean,
        inputData: {
          type: "boolean",
        },
      },
      testCaseDescription: '"type": "boolean" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "boolean",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.GitCommitHash,
        inputData: {
          type: "gitCommitHash",
        },
      },
      testCaseDescription: '"type": "gitCommitHash" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "gitCommitHash",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.Number,
        inputData: {
          type: "number",
        },
      },
      testCaseDescription: '"type": "number" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "number",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.PathWithExtension,
        inputData: {
          type: "pathWithExtension",
          extension: "json",
        },
      },
      testCaseDescription: '"type": "pathWithExtension" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "pathWithExtension",
          extension: FileExtensionSchema.parse("json"),
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.String,
        inputData: {
          type: "string",
        },
      },
      testCaseDescription: '"type": "string" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "string",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
  {
    testInput: {
      data: {
        validatorType: WorkflowStepInputPromptValidatorType.Url,
        inputData: {
          type: "url",
        },
      },
      testCaseDescription: '"type": "url" input',
    },
    testOutcome: {
      data: {
        result: true,
        parsedValue: {
          type: "url",
        },
      },
      testBehaviourDescription: "should succeed",
    },
  },
] satisfies {
  testInput: {
    data: {
      validatorType: WorkflowStepInputPromptValidatorTypeType;
      inputData: any;
    };
    testCaseDescription: string;
  };
  testOutcome: {
    data:
      | {
          result: true;
          parsedValue: z.output<
            (typeof inputPromptValidatorTypeToOptionalSchemaDataMapper)[keyof typeof inputPromptValidatorTypeToOptionalSchemaDataMapper]["schema"]
          >;
        }
      | {
          result: false;
        };
    testBehaviourDescription: string;
  };
}[];

describe("inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper", () => {
  for (const {
    testInput,
    testOutcome,
  } of testCasesForInputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper) {
    it(`for ${testInput.testCaseDescription} it ${testOutcome.testBehaviourDescription}`, async () => {
      const parsingResult = inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper[
        testInput.data.validatorType
      ].schema.safeParse(testInput.data.inputData);
      expect(parsingResult.success).toBe(testOutcome.data.result);
      if (testOutcome.data.result) {
        expect(parsingResult.data).toEqual(testOutcome.data.parsedValue);
      }
    });
  }
});
