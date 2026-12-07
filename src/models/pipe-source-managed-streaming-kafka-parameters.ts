import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mskAccessCredentialsSchema, type MskAccessCredentials } from "./msk-access-credentials.js";

export type PipeSourceManagedStreamingKafkaParameters = {
  /** The name of the topic that the pipe will read from. */
  topicName: string;
  /** The position in a stream from which to start reading. */
  startingPosition?: string;
  /** The maximum number of records to include in each batch. */
  batchSize?: number;
  /** The maximum length of a time to wait for events. */
  maximumBatchingWindowInSeconds?: number;
  /** The name of the destination queue to consume. */
  consumerGroupId?: string;
  /** Exactly one member is set. */
  credentials?: MskAccessCredentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeSourceManagedStreamingKafkaParametersSchema: Schema<PipeSourceManagedStreamingKafkaParameters> =
  s.object<PipeSourceManagedStreamingKafkaParameters>(
    {
      topicName: s.string(),
      startingPosition: s.optional(s.string()),
      batchSize: s.optional(s.int()),
      maximumBatchingWindowInSeconds: s.optional(s.int()),
      consumerGroupId: s.optional(s.string()),
      credentials: s.optional(s.lazy(() => mskAccessCredentialsSchema)),
      _keysMap: {
        topicName: "TopicName",
        startingPosition: "StartingPosition",
        batchSize: "BatchSize",
        maximumBatchingWindowInSeconds: "MaximumBatchingWindowInSeconds",
        consumerGroupId: "ConsumerGroupID",
        credentials: "Credentials",
      },
    },
    { additionalProperties: s.json() },
  );
