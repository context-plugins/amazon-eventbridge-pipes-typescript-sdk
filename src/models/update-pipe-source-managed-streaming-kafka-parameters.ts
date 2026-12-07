import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mskAccessCredentialsSchema, type MskAccessCredentials } from "./msk-access-credentials.js";

export type UpdatePipeSourceManagedStreamingKafkaParameters = {
  /** The maximum number of records to include in each batch. */
  batchSize?: number;
  /** Exactly one member is set. */
  credentials?: MskAccessCredentials;
  /** The maximum length of a time to wait for events. */
  maximumBatchingWindowInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePipeSourceManagedStreamingKafkaParametersSchema: Schema<UpdatePipeSourceManagedStreamingKafkaParameters> =
  s.object<UpdatePipeSourceManagedStreamingKafkaParameters>(
    {
      batchSize: s.optional(s.int()),
      credentials: s.optional(s.lazy(() => mskAccessCredentialsSchema)),
      maximumBatchingWindowInSeconds: s.optional(s.int()),
      _keysMap: {
        batchSize: "BatchSize",
        credentials: "Credentials",
        maximumBatchingWindowInSeconds: "MaximumBatchingWindowInSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
