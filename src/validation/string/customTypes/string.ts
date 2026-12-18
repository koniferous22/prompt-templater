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
