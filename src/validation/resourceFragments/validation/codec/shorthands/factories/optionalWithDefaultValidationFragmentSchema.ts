import z from "zod";

import { type WorkflowStepInputPromptValidatorTypeType } from "../../../../../../constants/enums/workflowStep/inputPromptValidatorType.js";
import type { AtLeastOneKey } from "../../../../../../generics/generics.js";
import type { NonEmptyArray } from "../../../../../array/higher-order/nonEmptyArray.js";
import { InputPromptOptionalValidationErrorMessageShorthandSchema } from "../errorMessages/inputPromptOptionalValidation.js";

export const createOptionalWithDefaultValidationFragmentSchema = <
  const ValidatorOptions extends Record<
    WorkflowStepInputPromptValidatorTypeType,
    {
      schema: z.ZodObject<{ type: z.ZodLiteral }>;
      shorthandSchema?: z.ZodLiteral<WorkflowStepInputPromptValidatorTypeType>;
      defaultValueInputSchema?: z.ZodType<any>;
      defaultValueOutputSchema: z.ZodType<any>;
    }
  > &
    AtLeastOneKey<ValidatorOptions>,
>(
  validatorOptions: ValidatorOptions,
  options: {
    defaultShorthand: WorkflowStepInputPromptValidatorTypeType | null;
  },
) => {
  const validatorOptionsAsEntries = Object.entries(validatorOptions);
  type SchemaType = (typeof validatorOptionsAsEntries)[number][1]["schema"];
  const validationFragmentOptions = validatorOptionsAsEntries.flatMap(
    ([key, { schema, shorthandSchema, defaultValueOutputSchema, defaultValueInputSchema }]) => {
      const outputSchema = {
        key,
        validator: {
          input: schema,
          output: schema,
        },
        value: {
          input: defaultValueInputSchema ?? defaultValueOutputSchema,
          output: defaultValueOutputSchema,
        },
      };
      return shorthandSchema !== undefined
        ? [
            outputSchema,
            {
              key,
              validator: {
                input: shorthandSchema,
                output: schema,
              },
              value: {
                input: defaultValueInputSchema ?? defaultValueOutputSchema,
                output: defaultValueOutputSchema,
              },
            },
          ]
        : [outputSchema];
    },
  ) as NonEmptyArray<{
    key: WorkflowStepInputPromptValidatorTypeType;
    validator: { input: any; output: SchemaType };
    value: { input: z.ZodType; output: z.ZodType };
  }>;
  const validationFragmentOptionSchemas = validationFragmentOptions.map(
    ({ key, validator, value }) =>
      z.codec(
        z.object({
          type: z.literal("optionalWithDefault"),
          validator:
            key === options.defaultShorthand
              ? validator.input.prefault(options.defaultShorthand)
              : validator.input,
          value: value.input,
          error: InputPromptOptionalValidationErrorMessageShorthandSchema.optional(),
        }),
        z.object({
          type: z.literal("optionalWithDefault"),
          validator: validator.output,
          value: value.output,
          error: InputPromptOptionalValidationErrorMessageShorthandSchema.optional(),
        }),
        {
          decode: ({ validator, ...rest }) => {
            const resolvedValidator =
              typeof validator === "string"
                ? {
                    type: validator,
                  }
                : validator;
            return {
              ...rest,
              validator: resolvedValidator,
            };
          },
          // @ts-expect-error
          encode: (value) => {
            return value;
          },
        },
      ),
  );
  return z.union([...validationFragmentOptionSchemas]);
};
