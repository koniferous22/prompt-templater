import z from "zod";

import { NonEmptyStringSchema } from "../../../../string/customTypes/string.js";
import { InputPromptValidationSchema } from "../../../validation/codec/shorthands/inputPrompt.js";
import { AbstractWorkflowStepSchema } from "../../abstract/schemas/abstractWorkflowStep.js";

export const InputWorkflowStepSchema = AbstractWorkflowStepSchema.safeExtend({
  type: z.literal("input"),
  message: NonEmptyStringSchema,
  validation: InputPromptValidationSchema,
});

export type InputWorkflowStep = z.output<typeof InputWorkflowStepSchema>;
