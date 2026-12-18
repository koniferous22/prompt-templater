import z from "zod";

import type { WorkflowStepInputPromptValidatorTypeType } from "../../../../../../constants/enums/workflowStep/inputPromptValidatorType.js";
import type { AtLeastOneKey } from "../../../../../../generics/generics.js";
import type { NonEmptyArray } from "../../../../../array/higher-order/nonEmptyArray.js";
import { NonEmptyStringSchema } from "../../../../../string/customTypes/string.js";

const InputPromptRequiredValidationErrorMessageSchema = z.object({
  requiredErrorMessage: NonEmptyStringSchema.optional(),
  typeErrorMessage: NonEmptyStringSchema.optional(),
});

export const createRequiredValidationFragmentSchema = <
  const ValidatorOptions extends Record<
    WorkflowStepInputPromptValidatorTypeType,
    {
      schema: z.ZodObject<{ type: z.ZodLiteral }>;
      shorthandSchema?: z.ZodLiteral<WorkflowStepInputPromptValidatorTypeType>;
    }
  > &
    AtLeastOneKey<ValidatorOptions>,
>(
  validatorOptions: ValidatorOptions,
  options: {
    defaultShorthand: WorkflowStepInputPromptValidatorTypeType | null;
  },
) => {
  const validatorOptionsAsArray = Object.values(validatorOptions);
  type SchemaType = (typeof validatorOptionsAsArray)[number]["schema"];
  const validatorOutputSchema = z.discriminatedUnion(
    "type",
    validatorOptionsAsArray.map(({ schema }) => schema) as NonEmptyArray<SchemaType>,
  );
  const validatorInputSchema = z.union([
    validatorOutputSchema,
    ...validatorOptionsAsArray
      .filter(({ shorthandSchema }) => shorthandSchema !== undefined)
      .map(({ shorthandSchema }) => shorthandSchema as NonNullable<typeof shorthandSchema>),
  ]);
  const validatorCodecSchema = z.codec(validatorInputSchema, validatorOutputSchema, {
    // @ts-expect-error
    decode: (value) => {
      return typeof value === "string"
        ? {
            type: value,
          }
        : value;
    },
    encode: (value) => {
      return value as any;
    },
  });
  const validatorSchema =
    options.defaultShorthand === null
      ? validatorCodecSchema
      : validatorCodecSchema.prefault(options.defaultShorthand);
  return z.object({
    type: z.literal("required"),
    validator: validatorSchema,
    error: InputPromptRequiredValidationErrorMessageSchema.optional(),
  });
};
