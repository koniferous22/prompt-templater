export const WorkflowStepInputPromptValidatorType = {
  Number: "number",
  String: "string",
  Boolean: "boolean",
  PathWithExtension: "pathWithExtension",
} as const;
export type WorkflowStepInputPromptValidatorTypeType =
  (typeof WorkflowStepInputPromptValidatorType)[keyof typeof WorkflowStepInputPromptValidatorType];
