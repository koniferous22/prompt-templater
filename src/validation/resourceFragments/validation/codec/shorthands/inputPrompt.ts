import z from "zod";

import { WorkflowStepInputPromptValidatorType } from "../../../../../constants/enums/workflowStep/inputPromptValidatorType.js";
import {
  inputPromptValidatorTypeToOptionalSchemaDataMapper,
  inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
  inputPromptValidatorTypeToRequiredSchemaDataMapper,
} from "../../../validator/codec/shorthands/inputPromptValidator.js";
import { createOptionalValidationFragmentSchema } from "./factories/optionalValidationFragmentSchema.js";
import { createOptionalWithDefaultValidationFragmentSchema } from "./factories/optionalWithDefaultValidationFragmentSchema.js";
import { createRequiredValidationFragmentSchema } from "./factories/requiredValidationFragmentSchema.js";

export const InputPromptValidationSchema = z.union([
  createOptionalValidationFragmentSchema(inputPromptValidatorTypeToOptionalSchemaDataMapper, {
    defaultShorthand: WorkflowStepInputPromptValidatorType.String,
  }),
  createRequiredValidationFragmentSchema(inputPromptValidatorTypeToRequiredSchemaDataMapper, {
    defaultShorthand: WorkflowStepInputPromptValidatorType.String,
  }),
  createOptionalWithDefaultValidationFragmentSchema(
    inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper,
    {
      defaultShorthand: WorkflowStepInputPromptValidatorType.String,
    },
  ),
]);
