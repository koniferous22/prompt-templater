export const WorkflowStepInputPromptValidatorType = {
  Boolean: "boolean",
  GitCommitHash: "gitCommitHash",
  Number: "number",
  PathWithExtension: "pathWithExtension",
  String: "string",
  Url: "url",
} as const;
export type WorkflowStepInputPromptValidatorTypeType =
  (typeof WorkflowStepInputPromptValidatorType)[keyof typeof WorkflowStepInputPromptValidatorType];
