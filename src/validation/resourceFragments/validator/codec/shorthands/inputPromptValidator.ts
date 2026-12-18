import z from "zod";

import {
  WorkflowStepInputPromptValidatorType,
  type WorkflowStepInputPromptValidatorTypeType,
} from "../../../../../constants/enums/workflowStep/inputPromptValidatorType.js";
import { FileExtensionSchema } from "../../../../path/customTypes/fileExtension.js";
import {
  GitCommitHashSchema,
  NonEmptyStringSchema,
  UrlSchema,
} from "../../../../string/customTypes/string.js";

// interfacing with "validation" layer - required validation

export const inputPromptValidatorTypeToRequiredSchemaDataMapper = {
  [WorkflowStepInputPromptValidatorType.Boolean]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.Boolean),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.Boolean),
  },
  [WorkflowStepInputPromptValidatorType.GitCommitHash]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.GitCommitHash),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.GitCommitHash),
  },
  [WorkflowStepInputPromptValidatorType.Number]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.Number),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.Number),
  },
  [WorkflowStepInputPromptValidatorType.PathWithExtension]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.PathWithExtension),
      extension: FileExtensionSchema,
    }),
  },
  [WorkflowStepInputPromptValidatorType.String]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.String),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.String),
  },
  [WorkflowStepInputPromptValidatorType.Url]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.Url),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.Url),
  },
} satisfies Record<
  WorkflowStepInputPromptValidatorTypeType,
  {
    schema: z.ZodObject<{ type: z.ZodLiteral }>;
    shorthandSchema?: z.ZodLiteral<WorkflowStepInputPromptValidatorTypeType>;
  }
>;

// interfacing with "validation" layer - optional validation

export const inputPromptValidatorTypeToOptionalSchemaDataMapper = {
  [WorkflowStepInputPromptValidatorType.Boolean]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.Boolean),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.Boolean),
  },
  [WorkflowStepInputPromptValidatorType.GitCommitHash]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.GitCommitHash),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.GitCommitHash),
  },
  [WorkflowStepInputPromptValidatorType.Number]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.Number),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.Number),
  },
  [WorkflowStepInputPromptValidatorType.PathWithExtension]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.PathWithExtension),
      extension: FileExtensionSchema,
    }),
  },
  [WorkflowStepInputPromptValidatorType.String]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.String),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.String),
  },
  [WorkflowStepInputPromptValidatorType.Url]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.Url),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.Url),
  },
} satisfies Record<
  WorkflowStepInputPromptValidatorTypeType,
  {
    schema: z.ZodObject<{ type: z.ZodLiteral }>;
    shorthandSchema?: z.ZodLiteral<WorkflowStepInputPromptValidatorTypeType>;
  }
>;

// interfacing with "validation" layer - optional with default value validation

export const inputPromptValidatorTypeToOptionalWithDefaultSchemaDataMapper = {
  [WorkflowStepInputPromptValidatorType.Boolean]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.Boolean),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.Boolean),
    defaultValueOutputSchema: z.boolean(),
  },
  [WorkflowStepInputPromptValidatorType.GitCommitHash]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.GitCommitHash),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.GitCommitHash),
    defaultValueOutputSchema: GitCommitHashSchema,
  },
  [WorkflowStepInputPromptValidatorType.Number]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.Number),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.Number),
    defaultValueOutputSchema: z.number(),
  },
  [WorkflowStepInputPromptValidatorType.PathWithExtension]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.PathWithExtension),
      extension: FileExtensionSchema,
    }),
    defaultValueOutputSchema: NonEmptyStringSchema,
  },
  [WorkflowStepInputPromptValidatorType.String]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.String),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.String),
    defaultValueOutputSchema: NonEmptyStringSchema,
  },
  [WorkflowStepInputPromptValidatorType.Url]: {
    schema: z.object({
      type: z.literal(WorkflowStepInputPromptValidatorType.Url),
    }),
    shorthandSchema: z.literal(WorkflowStepInputPromptValidatorType.Url),
    defaultValueOutputSchema: UrlSchema,
  },
} satisfies Record<
  WorkflowStepInputPromptValidatorTypeType,
  {
    schema: z.ZodObject<{ type: z.ZodLiteral }>;
    shorthandSchema?: z.ZodLiteral<WorkflowStepInputPromptValidatorTypeType>;
    defaultValueInputSchema?: z.ZodType<any>;
    defaultValueOutputSchema: z.ZodType<any>;
  }
>;
