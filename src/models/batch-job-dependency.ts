import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchJobDependency = {
  /** The job ID of the Batch job that's associated with this dependency. */
  jobId?: string;
  /** The type of the job dependency. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchJobDependencySchema: Schema<BatchJobDependency> = s.object<BatchJobDependency>(
  {
    jobId: s.optional(s.string()),
    type: s.optional(s.string()),
    _keysMap: {
      jobId: "JobId",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
