import z from "zod";

import {
  WorkflowStepInputPromptValidatorType,
  type WorkflowStepInputPromptValidatorTypeType,
} from "../../../../../constants/enums/workflowStep/inputPromptValidatorType.js";
import { NonEmptyStringSchema } from "../../../../string/customTypes/string.js";
import {
  inputPromptValidatorTypeToOptionalSchemaDataMapper,
  inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
  inputPromptValidatorTypeToRequiredSchemaDataMapper,
} from "../../../validator/codec/shorthands/inputPromptValidator.js";
import { createOptionalValidationSchema } from "./factories/optionalValidationSchema.js";
import { createOptionalWithDefaultValidationSchema } from "./factories/optionalWithDefaultValidationSchema.js";
import { createRequiredValidationSchema } from "./factories/requiredValidationSchema.js";

export const inputPromptValidatorToZodSchema = {
  boolean: z.boolean(),
  number: z.number(),
  string: NonEmptyStringSchema,
} satisfies Record<WorkflowStepInputPromptValidatorTypeType, z.ZodType<any>>;

export const InputPromptValidationSchema = z.union([
  createOptionalValidationSchema(inputPromptValidatorTypeToOptionalSchemaDataMapper, {
    defaultShorthand: WorkflowStepInputPromptValidatorType.String,
  }),
  createRequiredValidationSchema(inputPromptValidatorTypeToRequiredSchemaDataMapper, {
    defaultShorthand: WorkflowStepInputPromptValidatorType.String,
  }),
  createOptionalWithDefaultValidationSchema(
    inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
    {
      defaultShorthand: WorkflowStepInputPromptValidatorType.String,
    },
  ),
]);
