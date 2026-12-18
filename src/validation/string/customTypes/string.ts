import z from "zod";

import { errorMessages } from "../../../constants/errorMessages.js";

export const NonEmptyStringSchema = z
  .string()
  .nonempty({
    error: (iss) =>
      errorMessages.validation_string_customTypes_nonEmptyString_invalidInput({
        value: String(iss.input),
      }),
  })
  .brand<"NonEmptyString">();

export type NonEmptyString = z.output<typeof NonEmptyStringSchema>;

export const UrlSchema = NonEmptyStringSchema.check(z.url()).brand<"Url">();

export type Url = z.output<typeof UrlSchema>;

export const GitCommitHashSchema = NonEmptyStringSchema.regex(/^[0-9a-fA-F]{7,40}$/, {
  message: "Must be a git commit hash (7-40 hexadecimal characters)",
}).brand<"GitCommitHash">();

export type GitCommitHash = z.output<typeof GitCommitHashSchema>;
