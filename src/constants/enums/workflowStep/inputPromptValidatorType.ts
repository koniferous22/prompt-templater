export const WorkflowStepInputPromptValidatorType = {
  Number: "number",
  String: "string",
  Boolean: "boolean",
  PathWithExtension: "pathWithExtension",
  Url: "url",
} as const;
export type WorkflowStepInputPromptValidatorTypeType =
  (typeof WorkflowStepInputPromptValidatorType)[keyof typeof WorkflowStepInputPromptValidatorType];
