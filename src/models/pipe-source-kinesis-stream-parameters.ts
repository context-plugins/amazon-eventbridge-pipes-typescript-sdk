import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deadLetterConfigSchema, type DeadLetterConfig } from "./dead-letter-config.js";

export type PipeSourceKinesisStreamParameters = {
  /** The maximum number of records to include in each batch. */
  batchSize?: number;
  deadLetterConfig?: DeadLetterConfig;
  /**
   * Define how to handle item process failures. AUTOMATIC_BISECT halves each batch and retry each
   * half until all the records are processed or there is one failed message left in the batch.
   */
  onPartialBatchItemFailure?: string;
  /** The maximum length of a time to wait for events. */
  maximumBatchingWindowInSeconds?: number;
  /**
   * Discard records older than the specified age. The default value is -1, which sets the maximum
   * age to infinite. When the value is set to infinite, EventBridge never discards old records.
   */
  maximumRecordAgeInSeconds?: number;
  /**
   * Discard records after the specified number of retries. The default value is -1, which sets the
   * maximum number of retries to infinite. When MaximumRetryAttempts is infinite, EventBridge
   * retries failed records until the record expires in the event source.
   */
  maximumRetryAttempts?: number;
  /** The number of batches to process concurrently from each shard. The default value is 1. */
  parallelizationFactor?: number;
  /** The position in a stream from which to start reading. */
  startingPosition: string;
  /**
   * With StartingPosition set to AT_TIMESTAMP, the time from which to start reading, in Unix time
   * seconds.
   */
  startingPositionTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeSourceKinesisStreamParametersSchema: Schema<PipeSourceKinesisStreamParameters> =
  s.object<PipeSourceKinesisStreamParameters>(
    {
      batchSize: s.optional(s.int()),
      deadLetterConfig: s.optional(s.lazy(() => deadLetterConfigSchema)),
      onPartialBatchItemFailure: s.optional(s.string()),
      maximumBatchingWindowInSeconds: s.optional(s.int()),
      maximumRecordAgeInSeconds: s.optional(s.int()),
      maximumRetryAttempts: s.optional(s.int()),
      parallelizationFactor: s.optional(s.int()),
      startingPosition: s.string(),
      startingPositionTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        batchSize: "BatchSize",
        deadLetterConfig: "DeadLetterConfig",
        onPartialBatchItemFailure: "OnPartialBatchItemFailure",
        maximumBatchingWindowInSeconds: "MaximumBatchingWindowInSeconds",
        maximumRecordAgeInSeconds: "MaximumRecordAgeInSeconds",
        maximumRetryAttempts: "MaximumRetryAttempts",
        parallelizationFactor: "ParallelizationFactor",
        startingPosition: "StartingPosition",
        startingPositionTimestamp: "StartingPositionTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
