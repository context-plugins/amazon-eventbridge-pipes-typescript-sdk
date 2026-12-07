import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type ValidationException = {
  message?: string;
  /** The list of fields for which validation failed and the corresponding failure messages. */
  fieldList?: ValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionSchema: Schema<ValidationException> = s.object<ValidationException>(
  {
    message: s.optional(s.string()),
    fieldList: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
  },
  { additionalProperties: s.json() },
);
