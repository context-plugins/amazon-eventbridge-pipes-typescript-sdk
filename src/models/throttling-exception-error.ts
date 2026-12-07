import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThrottlingExceptionError = {
  message: string;
  /** The identifier of the service that caused the exception. */
  serviceCode?: string;
  /** The identifier of the quota that caused the exception. */
  quotaCode?: string;
  /** The number of seconds to wait before retrying the action that caused the exception. */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttlingExceptionErrorSchema: Schema<ThrottlingExceptionError> =
  s.object<ThrottlingExceptionError>(
    {
      message: s.string(),
      serviceCode: s.optional(s.string()),
      quotaCode: s.optional(s.string()),
      retryAfterSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
