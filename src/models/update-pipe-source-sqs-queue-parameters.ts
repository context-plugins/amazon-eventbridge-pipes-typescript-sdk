import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePipeSourceSqsQueueParameters = {
  /** The maximum number of records to include in each batch. */
  batchSize?: number;
  /** The maximum length of a time to wait for events. */
  maximumBatchingWindowInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePipeSourceSqsQueueParametersSchema: Schema<UpdatePipeSourceSqsQueueParameters> =
  s.object<UpdatePipeSourceSqsQueueParameters>(
    {
      batchSize: s.optional(s.int()),
      maximumBatchingWindowInSeconds: s.optional(s.int()),
      _keysMap: {
        batchSize: "BatchSize",
        maximumBatchingWindowInSeconds: "MaximumBatchingWindowInSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
