import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededExceptionError = {
  message: string;
  /** The ID of the resource that caused the exception. */
  resourceId: string;
  /** The type of resource that caused the exception. */
  resourceType: string;
  /** The identifier of the service that caused the exception. */
  serviceCode: string;
  /** The identifier of the quota that caused the exception. */
  quotaCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionErrorSchema: Schema<ServiceQuotaExceededExceptionError> =
  s.object<ServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      serviceCode: s.string(),
      quotaCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
