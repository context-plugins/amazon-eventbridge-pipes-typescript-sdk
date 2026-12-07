import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictExceptionError = {
  message: string;
  /** The ID of the resource that caused the exception. */
  resourceId: string;
  /** The type of resource that caused the exception. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionErrorSchema: Schema<ConflictExceptionError> = s.object<ConflictExceptionError>(
  {
    message: s.string(),
    resourceId: s.string(),
    resourceType: s.string(),
  },
  { additionalProperties: s.json() },
);
