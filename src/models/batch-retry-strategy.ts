import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchRetryStrategy = {
  /**
   * The number of times to move a job to the RUNNABLE status. If the value of attempts is greater
   * than one, the job is retried on failure the same number of attempts as the value.
   */
  attempts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchRetryStrategySchema: Schema<BatchRetryStrategy> = s.object<BatchRetryStrategy>(
  {
    attempts: s.optional(s.int()),
    _keysMap: {
      attempts: "Attempts",
    },
  },
  { additionalProperties: s.json() },
);
