import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalExceptionError = {
  message: string;
  /** The number of seconds to wait before retrying the action that caused the exception. */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalExceptionErrorSchema: Schema<InternalExceptionError> = s.object<InternalExceptionError>(
  {
    message: s.string(),
    retryAfterSeconds: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
