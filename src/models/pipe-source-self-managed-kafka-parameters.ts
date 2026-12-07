import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  selfManagedKafkaAccessConfigurationCredentialsSchema,
  type SelfManagedKafkaAccessConfigurationCredentials,
} from "./self-managed-kafka-access-configuration-credentials.js";
import {
  selfManagedKafkaAccessConfigurationVpcSchema,
  type SelfManagedKafkaAccessConfigurationVpc,
} from "./self-managed-kafka-access-configuration-vpc.js";

export type PipeSourceSelfManagedKafkaParameters = {
  /** The name of the topic that the pipe will read from. */
  topicName: string;
  /** The position in a stream from which to start reading. */
  startingPosition?: string;
  /** An array of server URLs. */
  additionalBootstrapServers?: string[];
  /** The maximum number of records to include in each batch. */
  batchSize?: number;
  /** The maximum length of a time to wait for events. */
  maximumBatchingWindowInSeconds?: number;
  /** The name of the destination queue to consume. */
  consumerGroupId?: string;
  /** Exactly one member is set. */
  credentials?: SelfManagedKafkaAccessConfigurationCredentials;
  /** The ARN of the Secrets Manager secret used for certification. */
  serverRootCaCertificate?: string;
  vpc?: SelfManagedKafkaAccessConfigurationVpc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipeSourceSelfManagedKafkaParametersSchema: Schema<PipeSourceSelfManagedKafkaParameters> =
  s.object<PipeSourceSelfManagedKafkaParameters>(
    {
      topicName: s.string(),
      startingPosition: s.optional(s.string()),
      additionalBootstrapServers: s.optional(s.array(s.string())),
      batchSize: s.optional(s.int()),
      maximumBatchingWindowInSeconds: s.optional(s.int()),
      consumerGroupId: s.optional(s.string()),
      credentials: s.optional(s.lazy(() => selfManagedKafkaAccessConfigurationCredentialsSchema)),
      serverRootCaCertificate: s.optional(s.string()),
      vpc: s.optional(s.lazy(() => selfManagedKafkaAccessConfigurationVpcSchema)),
      _keysMap: {
        topicName: "TopicName",
        startingPosition: "StartingPosition",
        additionalBootstrapServers: "AdditionalBootstrapServers",
        batchSize: "BatchSize",
        maximumBatchingWindowInSeconds: "MaximumBatchingWindowInSeconds",
        consumerGroupId: "ConsumerGroupID",
        credentials: "Credentials",
        serverRootCaCertificate: "ServerRootCaCertificate",
        vpc: "Vpc",
      },
    },
    { additionalProperties: s.json() },
  );
